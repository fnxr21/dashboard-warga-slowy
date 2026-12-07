#!/usr/bin/env python3
"""Fetch the comments of a channel's latest videos and write them to a JSON file.

Runs in GitHub Actions (see .github/workflows/youtube-comments.yml); the site reads the output
from the repo's `data` branch. Uses only the standard library.

Usage:
    YOUTUBE_API_KEY=... python3 scripts/fetch_youtube_comments.py --out comments.json

The API key is read from the environment and never printed: request URLs carry it, so errors
report only the endpoint, HTTP status and YouTube's error reason.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

API_BASE = os.environ.get("YOUTUBE_API_BASE", "https://www.googleapis.com/youtube/v3")
CHANNEL_HANDLE = "@arfyslowy"
VIDEO_COUNT = 3
COMMENTS_PER_VIDEO = 100  # the API maximum for one page; the site shows them 20 at a time


class ApiError(Exception):
    def __init__(self, endpoint: str, status: int | None, reason: str) -> None:
        super().__init__(f"{endpoint}: HTTP {status} {reason}".strip())
        self.status = status
        self.reason = reason


def api_get(endpoint: str, key: str, **params: Any) -> dict[str, Any]:
    url = f"{API_BASE}/{endpoint}?{urllib.parse.urlencode({**params, 'key': key})}"
    request = urllib.request.Request(url, headers={"Accept": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            return json.load(response)
    except urllib.error.HTTPError as error:
        reason = ""
        try:
            reason = json.load(error)["error"]["errors"][0]["reason"]
        except Exception:
            pass
        # `from None` drops the original exception, whose message would include the URL (and key).
        raise ApiError(endpoint, error.code, reason) from None
    except urllib.error.URLError as error:
        raise ApiError(endpoint, None, str(error.reason)) from None


def latest_videos(key: str) -> list[dict[str, Any]]:
    channels = api_get("channels", key, part="contentDetails", forHandle=CHANNEL_HANDLE)
    if not channels.get("items"):
        raise ApiError("channels", 404, f"channel {CHANNEL_HANDLE} not found")
    uploads = channels["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]

    # "UULF…" is the long-form uploads list, i.e. the channel's Videos tab (no Shorts or lives).
    # It is not formally documented, so fall back to all uploads if YouTube rejects it.
    try:
        items = api_get(
            "playlistItems",
            key,
            part="snippet,contentDetails",
            playlistId="UULF" + uploads[2:],
            maxResults=VIDEO_COUNT,
        )["items"]
    except ApiError as error:
        if error.status != 404:
            raise
        items = api_get(
            "playlistItems",
            key,
            part="snippet,contentDetails",
            playlistId=uploads,
            maxResults=VIDEO_COUNT,
        )["items"]

    return [
        {
            "id": item["contentDetails"]["videoId"],
            "title": item["snippet"]["title"],
            "publishedAt": item["contentDetails"].get("videoPublishedAt")
            or item["snippet"]["publishedAt"],
        }
        for item in items
    ]


def video_comments(key: str, video_id: str) -> list[dict[str, Any]]:
    try:
        threads = api_get(
            "commentThreads",
            key,
            part="snippet",
            videoId=video_id,
            order="relevance",
            maxResults=COMMENTS_PER_VIDEO,
            textFormat="plainText",
        )["items"]
    except ApiError as error:
        if error.reason == "commentsDisabled":
            return []
        raise

    comments = []
    for thread in threads:
        top = thread["snippet"]["topLevelComment"]["snippet"]
        comments.append(
            {
                "id": thread["id"],
                "author": top["authorDisplayName"],
                "text": top["textDisplay"],
                "likeCount": top.get("likeCount", 0),
                "publishedAt": top["publishedAt"],
            }
        )
    return comments


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--out", type=Path, required=True, help="JSON file to write")
    args = parser.parse_args()

    key = os.environ.get("YOUTUBE_API_KEY", "").strip()
    if not key:
        print("YOUTUBE_API_KEY is not set", file=sys.stderr)
        return 1

    try:
        videos = latest_videos(key)
        for video in videos:
            video["comments"] = video_comments(key, video["id"])
    except ApiError as error:
        print(f"YouTube API error: {error}", file=sys.stderr)
        return 1

    data = {"videos": videos}

    # Skip the write when nothing but the timestamp would change, so the workflow makes no commit.
    if args.out.exists():
        previous = json.loads(args.out.read_text(encoding="utf-8"))
        previous.pop("updatedAt", None)
        if previous == data:
            print("No changes")
            return 0

    data = {"updatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"), **data}
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    total = sum(len(v["comments"]) for v in videos)
    print(f"Wrote {len(videos)} videos and {total} comments to {args.out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
