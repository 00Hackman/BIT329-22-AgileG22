"""Count In Progress cards on the Group 22 board against the team charter's WIP limit."""
import json
import subprocess

PROJECT = "2"
OWNER = "00Hackman"
MEMBERS = 5
LIMIT_PER_PERSON = 1


def counts():
    out = subprocess.run(
        ["gh", "project", "item-list", PROJECT, "--owner", OWNER,
         "--format", "json", "--limit", "100"],
        capture_output=True, text=True, check=True,
    ).stdout
    items = json.loads(out)["items"]
    tally = {}
    for it in items:
        status = it.get("status", "No status")
        tally[status] = tally.get(status, 0) + 1
    return tally, items


def per_person_in_progress(items):
    tally = {}
    for it in items:
        if it.get("status") != "In Progress":
            continue
        content = it.get("content") or {}
        assignees = content.get("assignees") or []
        if not assignees:
            tally["<unassigned>"] = tally.get("<unassigned>", 0) + 1
            continue
        for a in assignees:
            login = a.get("login", "<unknown>")
            tally[login] = tally.get(login, 0) + 1
    return tally


def main():
    tally, items = counts()
    limit = MEMBERS * LIMIT_PER_PERSON
    in_progress = tally.get("In Progress", 0)
    print(f"cards on board: {len(items)}")
    for status in ("Todo", "In Progress", "Done"):
        print(f"  {status:<12} {tally.get(status, 0)}")
    print(f"WIP limit: {LIMIT_PER_PERSON} per person x {MEMBERS} members = {limit}")

    by_person = per_person_in_progress(items)
    if by_person:
        print("In Progress by assignee:")
        for login, n in sorted(by_person.items()):
            flag = "  <-- OVER" if login != "<unassigned>" and n > LIMIT_PER_PERSON else ""
            print(f"  {login:<12} {n}{flag}")

    breach_person = any(
        n > LIMIT_PER_PERSON for login, n in by_person.items() if login != "<unassigned>"
    )
    if in_progress > limit:
        print(f"VIOLATION: {in_progress} In Progress exceeds the team limit of {limit}")
        return 1
    if breach_person:
        print(f"VIOLATION: a person holds more than {LIMIT_PER_PERSON} In Progress card")
        return 1
    print(f"OK: {in_progress} In Progress, {limit - in_progress} slot(s) free")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
