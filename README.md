# Logica pentru bac

An interactive logic textbook, in Romanian, for students preparing for the baccalaureate. It covers the ninth-grade logic curriculum in six chapters.

**[Open the book](https://startcurs.ro/logica/)**

<table>
  <tr>
    <td align="center"><b>Cover</b><br><img src="docs/cover.jpg" width="205" alt="Cover"></td>
    <td align="center"><b>Venn diagrams</b><br><img src="docs/venn.jpg" width="205" alt="Venn diagrams"></td>
    <td align="center"><b>Practice</b><br><img src="docs/practice.jpg" width="205" alt="Practice"></td>
    <td align="center"><b>Exam</b><br><img src="docs/exam.jpg" width="205" alt="Exam"></td>
  </tr>
</table>

## What is inside

- **Short lessons with drawings that move.** A syllogism is checked on a Venn diagram, one step at a time.
- **35 types of exercises,** generated and corrected on the spot.
- **Exam simulation** with the structure and points of the real paper, a three-hour timer and the marking scheme at the end.
- **A map of past papers** from 2015 to 2026, showing how many points each topic was worth.
- **Works offline** after the first visit. Progress stays on the student's device, with no account.

## Build

```bash
python -X utf8 build.py
python scripturi/serve_utf8.py 8792 dist
```

The script joins the chapters in `continut/`, the data in `date/`, the styles and the JavaScript into one page in `dist/`. It needs only Python. The past papers are not included; to link them, put the PDF files in `subiecte-bac/`. The tests in `teste/` check the generators and the answers.

## License

Code under MIT. Lessons, texts and images under CC BY-NC-SA 4.0. Details in [LICENSE-CONTENT.md](LICENSE-CONTENT.md).

## Author

Designed by [Cristian Belean](https://cristianbelean.ro) and built with Claude Code and Codex.
