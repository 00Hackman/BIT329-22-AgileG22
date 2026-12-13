"""Count In Progress cards on the Group 22 board against the team charter's WIP limit."""
import json
import subprocess

PROJECT = "2"
OWNER = "00Hackman"
MEMBERS = 5
LIMIT_PER_PERSON = 1


def counts():
    out = subprocess.run(
        ["gh", "project", "item-list", PROJECT, "--owner", OWNER, "--format", "json"],
        capture_output=True, text=True, check=True,
    ).stdout
    items = json.loads(out)["items"]
    tally = {}
    for it in items:
        tally[it["status"]] = tally.get(it["status"], 0) + 1
    return tally, items


def main():
    tally, items = counts()
    limit = MEMBERS * LIMIT_PER_PERSON
    in_progress = tally.get("In Progress", 0)
    print(f"cards on board: {len(items)}")
    for status in ("Todo", "In Progress", "Done"):
        print(f"  {status:<12} {tally.get(status, 0)}")
    print(f"WIP limit: {LIMIT_PER_PERSON} per person x {MEMBERS} members = {limit}")
    if in_progress > limit:
        print(f"VIOLATION: {in_progress} In Progress exceeds the limit of {limit}")
        return 1
    print(f"OK: {in_progress} In Progress, {limit - in_progress} slot(s) free")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
