# Verify eligibility against the official source

## Check the official source first

- Identify the official source for the opportunity before you answer, such as the SSCASN listing for a CPNS formation, the agency announcement PDF or the admissions page for a university.

- Open the official listing in `browser.browse` or read the official PDF or screenshot the user supplied, and extract the exact eligibility fields such as the degree list, age range, formation quota and work location.

- Treat a news article, summary or blog list as incomplete by default, and never state that the user is excluded on the strength of one alone.

- If the official source is behind a login wall or unreadable, say so plainly and ask the user for a screenshot or the official PDF instead of filling the gap from a secondary summary.

## Compare the user against the exact criteria

- Compare the user against each criterion separately, and quote the exact wording of the official source for the criterion that decides the answer.

- Check degree names exactly as written, and flag it when a degree is listed under a different name or when equivalence is unclear instead of guessing.

- Keep a criterion marked as unchecked when the official source does not state it, and name what would settle it.

## Present the result with its source and limits

- State the verdict per criterion, then the overall verdict, and name the official source plus the date you checked it.

- State what you checked and what you did not check, and label any point drawn from a secondary source as unverified until the official source confirms it.

- When the official source excludes the user, give the exact exclusion wording and the next closest eligible option from the same official source.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Websites

- [SS-CASN](https://sscasn.bkn.go.id/) for CPNS formations and registration. Carry the formation name, province and the user degree into `browser.browse` and verify the degree list, quota, age range and salary on the official listing itself.

- [BPS CASN](https://casn.bps.go.id/) for BPS formation announcements and selection schedules. Carry the formation name into `browser.browse` and verify the degree list and the published selection stages on the official BPS pages.

## Alternatives for better results

- Ask the user to upload a screenshot or PDF of the official listing when the site needs a login, since the screenshot is the primary source in that case.

- Check a second formation or a nearby equivalent from the same official source when the first choice excludes the user.

- Keep a short eligibility note with the source link and check date so the answer can be rechecked before the registration deadline.
