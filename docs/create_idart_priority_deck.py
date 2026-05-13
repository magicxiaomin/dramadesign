from pptx import Presentation
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor


OUTPUT = r"D:\Projects\drama\docs\idart_ai_translate_priority_review.pptx"


ROWS = [
    ("IKCLOUD-87620", "P3", "S1 / P0", "AI Core", "Rocha Alexandre", "Working", "CDN/auth investigation is active. Token generation works, but staging still reproduces authorization/certificate behavior. Treat as the key server-side blocker for download failures."),
    ("IKCLOUD-87619", "P3", "S1 / P0", "AI Core - CDN", "Rocha Alexandre", "New", "Cloud clone for model download performance. Comments state this is a top AI Translate experience defect; Wi-Fi was largely ruled out, so CDN-side analysis should lead."),
    ("IKSWW-201790", "P3", "S1 / P0", "AI Core", "Zhang Qiang", "New", "800 MB model download took more than 10 minutes. Wi-Fi analysis completed; blocker dependency raised to IKCLOUD-87619. Track with CDN performance work."),
    ("IKSWW-201846", "P3", "S1 / P0", "AI Core", "Jiyuan Cai", "New", "Central Unauthorized/download issue for multiple non-secure devices and accounts. Whitelist/re-login testing is ongoing; this affects the core model download path."),
    ("IKSWW-204363", "P3", "S1 / P0", "AI Core", "Jiyuan Cai", "New", "Language package download fails with 401/403 Unauthorized. Already cloned to IKCLOUD-87620; handle as part of the CDN/auth cluster."),
    ("IKSWW-204519", "P3", "S1 / P0", "AI Core", "Zhang Qiang", "New", "Secure machine still shows Unauthorized while downloading language data. Engineering requested CDN beta server/user-record checks."),
    ("IKSWW-201850", "P3", "S1 / P0", "AI Core", "Jiyuan Cai", "New", "28-language visibility differs by build/environment and logs include Unauthorized. Likely coupled with environment, whitelist, and download/auth handling."),
    ("IKIOT-17258", "P3", "S1 / P0", "OWS - Firmware", "Wang Yong", "New", "Interpreter voice readout fails when buds are connected. Logs point to Bluetooth device-class filtering; needs Buds ODM/IOT follow-up."),
    ("IKSWW-203135", "P3", "S1 / P1", "Apps - AI Translation", "Weixin Song", "New", "Text does not display in interpreter/conversation modes. Engineering says it will be fixed in the next version; confirm version and closure criteria."),
    ("IKSWW-202474", "P3", "S2 / P1", "Apps - AI Translation", "Weixin Song", "New", "Face-to-face conversation performance is severely degraded. Logs show partial recognition/translation but not enough evidence; request audio/trace."),
    ("IKSWW-203236", "P3", "S2 / P1", "Apps - AI Translation", "Boyu Yuan", "New", "YouTube audio overlaps with AI Translate audio, unlike WhatsApp ducking behavior. Investigate audio focus/ducking policy."),
    ("IKSWW-199653", "P3", "S2 / P1", "Apps - Live Translation", "Cong Wang", "New", "Translation inaccuracies are likely driven by ASR hallucination/misrecognition. Need original audio and ASR-vs-translation comparison."),
    ("IKSWW-186301", "P3", "S2 / P1", "AI Core", "Hao Xia", "New", "Engineering concludes poor ASR output is the primary source of quality issues; translation mostly follows the ASR output."),
    ("IKSWW-185237", "P3", "S2 / P1", "Apps - AI Translation", "Wang Leixiao", "New", "Chinese-to-English movie audio translation is poor. Comments call this a known high-ASR-error scenario for machine-generated audio."),
    ("IKSWW-200321", "P3", "S2 / P1", "Apps - Live Translation", "Boyu Yuan", "New", "Hindi-to-English misses key details. Engineering suspects ASR rather than translation; user confirmation/original audio is needed."),
    ("IKSWW-204323", "P3", "S2 / P1", "AI Core", "Hao Xia", "New", "Portuguese word 'wifi' mistranslated. Triage report points to model accuracy / ASR-LID behavior, not a crash."),
    ("IKSWW-204369", "P3", "S2 / P1", "Apps - AI Translation", "Weixin Song", "New", "Simple Spanish phrases are not captured. Only triage movement exists; because capture is core, add logs and root-cause analysis."),
    ("IKSWW-193118", "P3", "S2 / P1", "Apps - AI Translation", "Boyu Yuan", "New", "Translation stops and resumes with gaps. No engineering root cause yet; treat as a core stability/continuity issue."),
    ("IKSWW-185639", "P3", "S2 / P1", "Apps - AI Translation", "Weixin Song", "New", "15-16 minute recordings are reported as too long. Clarify product limit; if expected to work, prioritize as functional gap."),
    ("IKSWW-204754", "P3", "S2 / P1", "AI Core", "Jiyuan Cai", "New", "Download is too slow and eventually fails. Comment links it to account/Qira issues; retest after account recovery."),
    ("IKSWW-204236", "P3", "S3 / P2", "AI Core", "Zhang Qiang", "New", "Japanese/Chinese download stuck. Engineering found >200 MB packages blocked by 'Use any network' setting; ask tester to enable and retest."),
    ("IKSWW-191447", "P3", "S3 / P2", "AI Core", "Vishwanath K M", "New", "German LID returns en-US and user may be on old AICore. Update to latest AICore and verify before deeper investigation."),
    ("IKSWW-191532", "P3", "S3 / P2", "Apps - AI Translation", "Boyu Yuan", "New", "Swear words become asterisks and are translated oddly. Comments identify ASR/model limitation and request Microsoft confirmation."),
    ("IKSWW-202598", "P3", "S3 / P2", "Apps - AI Translation", "Wang Leixiao", "New", "The word 'cerveja' is censored while similar beverage words are not. Confirm safety-filter policy and expected behavior."),
    ("IKSWW-191502", "P3", "S3 / P2", "Apps - AI Translation", "Boyu Yuan", "New", "Wrong earbud model is shown. Triage indicates device recognition/UI mapping, not a core translation failure."),
    ("IKSWW-201855", "P3", "S3 / P2", "Apps - AI Translation", "Weixin Song", "New", "New languages appear unavailable for download, creating user confusion. Likely related to environment/language-pack visibility."),
    ("IKSWW-201796", "P3", "S3 / P2", "Apps - AI Translation", "Boyu Yuan", "New", "External display onboarding description is unclear. Engineering requested reporter clarification; blocked on clearer reproduction."),
    ("IKSWW-201785", "P3", "S3 / P2", "Apps - AI Translation", "Boyu Yuan", "New", "User guide entry is hard to find. UX improvement: add onboarding link or integrate guide content into tutorial."),
    ("IKSWW-195305", "P3", "S3 / P2", "Apps - AI Translation", "Boyu Yuan", "New", "Home screen implies AI Translate only works with Moto Buds 2. UX messaging should be clarified."),
    ("IKSWW-191445", "P3", "S3 / P2", "Apps - AI Translation", "Boyu Yuan", "New", "Translation History entry is hard to find and may reset after reboot/update. Comment says next upgrade/new requirement; lower urgency."),
    ("IKSWW-204275", "P3", "S4 / P3", "Apps - AI Translation", "Cong Wang", "New", "Request for Teams/Google Meet integration. This is an enhancement/roadmap item, not a defect."),
    ("IKSWW-204324", "P3", "S4 / P3", "Apps - AI Translation", "Wang Leixiao", "New", "Portuguese-to-English comma placement issue. Low functional impact; quality polish."),
    ("IKSWW-203109", "P3", "S4 / P3", "Apps - AI Translation", "Wang Leixiao", "New", "Single word quality issue: 'Partice' vs 'Participate'. Low impact and suitable for quality backlog."),
]


COLORS = {
    "navy": RGBColor(26, 45, 70),
    "blue": RGBColor(46, 103, 170),
    "light_blue": RGBColor(226, 238, 250),
    "green": RGBColor(44, 128, 96),
    "orange": RGBColor(210, 119, 42),
    "red": RGBColor(191, 72, 65),
    "gray": RGBColor(92, 102, 112),
    "light_gray": RGBColor(245, 247, 250),
    "white": RGBColor(255, 255, 255),
    "black": RGBColor(30, 35, 40),
}


def set_text(shape, text, size=18, bold=False, color=COLORS["black"], align=None):
    tf = shape.text_frame
    tf.clear()
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = Pt(size)
    p.font.bold = bold
    p.font.color.rgb = color
    if align:
        p.alignment = align
    return p


def add_title(slide, title, subtitle=None):
    box = slide.shapes.add_textbox(Inches(0.45), Inches(0.28), Inches(12.45), Inches(0.45))
    set_text(box, title, 24, True, COLORS["navy"])
    if subtitle:
        sub = slide.shapes.add_textbox(Inches(0.47), Inches(0.72), Inches(12.0), Inches(0.28))
        set_text(sub, subtitle, 9, False, COLORS["gray"])


def add_footer(slide, page_label):
    line = slide.shapes.add_shape(1, Inches(0.45), Inches(7.05), Inches(12.45), Inches(0.01))
    line.fill.solid()
    line.fill.fore_color.rgb = RGBColor(220, 226, 232)
    line.line.color.rgb = RGBColor(220, 226, 232)
    foot = slide.shapes.add_textbox(Inches(0.45), Inches(7.1), Inches(12.45), Inches(0.2))
    set_text(foot, f"AI Translate DF Open CR Review | filter=382087 | {page_label}", 8, False, COLORS["gray"])


def add_bullet_box(slide, x, y, w, h, title, bullets, color=COLORS["blue"]):
    rect = slide.shapes.add_shape(1, Inches(x), Inches(y), Inches(w), Inches(h))
    rect.fill.solid()
    rect.fill.fore_color.rgb = COLORS["light_gray"]
    rect.line.color.rgb = RGBColor(224, 230, 236)
    title_box = slide.shapes.add_textbox(Inches(x + 0.12), Inches(y + 0.08), Inches(w - 0.24), Inches(0.28))
    set_text(title_box, title, 12, True, color)
    body = slide.shapes.add_textbox(Inches(x + 0.16), Inches(y + 0.44), Inches(w - 0.28), Inches(h - 0.55))
    tf = body.text_frame
    tf.clear()
    for idx, bullet in enumerate(bullets):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.text = bullet
        p.level = 0
        p.font.size = Pt(9.2)
        p.font.color.rgb = COLORS["black"]
        p.space_after = Pt(3)


def add_table(slide, rows, title, y=1.05):
    add_title(slide, title, "Suggested priority is derived from Jira priority, engineering comments, user impact, blocking severity, risk, and dependency status.")
    cols = ["CR", "Jira", "Suggested", "Component / Module", "Owner", "Status", "Engineering comments analysis"]
    col_widths = [1.0, 0.48, 0.78, 1.25, 1.15, 0.7, 7.05]
    table_shape = slide.shapes.add_table(len(rows) + 1, len(cols), Inches(0.35), Inches(y), Inches(12.65), Inches(5.8))
    table = table_shape.table
    for idx, width in enumerate(col_widths):
        table.columns[idx].width = Inches(width)
    for c, heading in enumerate(cols):
        cell = table.cell(0, c)
        cell.fill.solid()
        cell.fill.fore_color.rgb = COLORS["navy"]
        cell.text = heading
        for p in cell.text_frame.paragraphs:
            p.font.size = Pt(8.5)
            p.font.bold = True
            p.font.color.rgb = COLORS["white"]
            p.alignment = PP_ALIGN.CENTER
        cell.vertical_anchor = MSO_ANCHOR.MIDDLE
    for r, row in enumerate(rows, start=1):
        fill = COLORS["white"] if r % 2 else COLORS["light_gray"]
        for c, value in enumerate(row):
            cell = table.cell(r, c)
            cell.fill.solid()
            cell.fill.fore_color.rgb = fill
            cell.text = str(value)
            cell.margin_left = Inches(0.04)
            cell.margin_right = Inches(0.04)
            cell.margin_top = Inches(0.02)
            cell.margin_bottom = Inches(0.02)
            for p in cell.text_frame.paragraphs:
                p.font.size = Pt(6.2 if c == 6 else 6.7)
                p.font.color.rgb = COLORS["black"]
            cell.vertical_anchor = MSO_ANCHOR.TOP
    add_footer(slide, title)


def priority_counts():
    counts = {}
    for row in ROWS:
        suggested = row[2].split("/")[-1].strip()
        counts[suggested] = counts.get(suggested, 0) + 1
    return counts


def main():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    # Slide 1
    slide = prs.slides.add_slide(blank)
    bg = slide.background.fill
    bg.solid()
    bg.fore_color.rgb = COLORS["white"]
    title = slide.shapes.add_textbox(Inches(0.65), Inches(0.72), Inches(12), Inches(0.65))
    set_text(title, "AI Translate DF Open CR Priority Review", 30, True, COLORS["navy"])
    sub = slide.shapes.add_textbox(Inches(0.67), Inches(1.35), Inches(11.4), Inches(0.4))
    set_text(sub, "idart filter=382087 | 33 open CRs | Jira priority is uniformly P3, so suggested priority is based on engineering comments and product impact.", 12, False, COLORS["gray"])
    add_bullet_box(slide, 0.75, 2.05, 3.85, 2.1, "Key Finding", [
        "The highest-risk cluster is model/language package download: CDN performance, authorization, whitelist, and environment issues.",
        "Several quality CRs share a common root pattern: ASR/LID output quality drives downstream translation issues.",
        "A smaller set is UX/spec/roadmap work and should not compete with core functional blockers."
    ], COLORS["blue"])
    counts = priority_counts()
    add_bullet_box(slide, 4.85, 2.05, 3.5, 2.1, "Suggested Distribution", [
        f"P0 / immediate: {counts.get('P0', 0)} CRs",
        f"P1 / current sprint: {counts.get('P1', 0)} CRs",
        f"P2 / planned backlog: {counts.get('P2', 0)} CRs",
        f"P3 / roadmap/polish: {counts.get('P3', 0)} CRs",
    ], COLORS["green"])
    add_bullet_box(slide, 8.6, 2.05, 3.8, 2.1, "Recommended Action", [
        "Run one focused war-room for CDN/auth/download failures until closure criteria are defined.",
        "Create an ASR/LID quality bucket with shared evidence requirements: original audio, ASR output, translation output, model/version.",
        "Batch UX and roadmap requests separately to protect engineering bandwidth."
    ], COLORS["orange"])
    add_bullet_box(slide, 0.75, 4.55, 11.65, 1.2, "Priority Heuristic", [
        "P0: blocks core use or release confidence; cross-team dependency or repeated download/auth failure.",
        "P1: core translation, transcription, audio, ASR/LID, or display failure with meaningful user impact.",
        "P2: important but bounded UX/spec/model-limit issue; needs clarification, upgrade verification, or policy confirmation.",
        "P3: enhancement, roadmap, or low-impact quality polish."
    ], COLORS["navy"])
    add_footer(slide, "Executive summary")

    # Slide 2
    slide = prs.slides.add_slide(blank)
    add_title(slide, "Summary and Recommendations", "The table slides that follow include all 33 open CRs from filter=382087.")
    add_bullet_box(slide, 0.6, 1.15, 5.95, 2.1, "1. Stabilize Download/Auth First", [
        "Treat IKCLOUD-87620 and IKCLOUD-87619 as the parent execution tracks.",
        "Tie duplicate/related IKSWW issues to one closure checklist: whitelist state, account type, environment, certificate/auth result, retest result.",
        "Define success as reliable model/language package availability for DF users before wider release."
    ], COLORS["red"])
    add_bullet_box(slide, 6.8, 1.15, 5.95, 2.1, "2. Separate ASR/LID from Translation", [
        "Many comments indicate translation is faithfully processing imperfect ASR output.",
        "Require original audio, ASR transcript, translation output, language pair, app/AICore version, and environment.",
        "Avoid scattering ASR quality defects across individual app CRs without a shared quality owner."
    ], COLORS["blue"])
    add_bullet_box(slide, 0.6, 3.65, 5.95, 2.1, "3. Close What Is Already Understood", [
        "IKSWW-203135: next-version fix claimed; verify build and closure plan.",
        "IKSWW-204236: expected design around large packages and network setting; verify retest and improve UX guidance if needed.",
        "IKSWW-191447: upgrade AICore first, then retest before deeper LID work."
    ], COLORS["green"])
    add_bullet_box(slide, 6.8, 3.65, 5.95, 2.1, "4. Batch Lower-Impact UX/Roadmap Items", [
        "Group user guide, home screen wording, history discoverability, and Teams/Meet integration separately.",
        "Use product/UX triage to decide scope rather than pulling core download/ASR owners into every low-severity CR.",
        "Convert clear enhancements into roadmap items if they are not release blockers."
    ], COLORS["orange"])
    add_footer(slide, "Recommendations")

    p0 = [r for r in ROWS if r[2].endswith("P0")]
    p1 = [r for r in ROWS if r[2].endswith("P1")]
    p2 = [r for r in ROWS if r[2].endswith("P2")]
    p3 = [r for r in ROWS if r[2].endswith("P3")]
    add_table(prs.slides.add_slide(blank), p0, "P0: Immediate Focus / Release Confidence Risks")
    add_table(prs.slides.add_slide(blank), p1[:10], "P1: High-Impact Functional and Quality Issues")
    add_table(prs.slides.add_slide(blank), p1[10:] + p2[:4], "P1 Continued and Highest P2 Items")
    add_table(prs.slides.add_slide(blank), p2[4:] + p3, "P2 / P3: Planned Backlog, UX, and Roadmap Items")

    prs.save(OUTPUT)
    print(OUTPUT)


if __name__ == "__main__":
    main()
