from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


OUTPUT = "Makueni_Youth_Website_Budget_and_Workplan.docx"


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    tc_pr.append(shd)


def set_cell_text(cell, text, bold=False, color=None):
    cell.text = ""
    paragraph = cell.paragraphs[0]
    run = paragraph.add_run(str(text))
    run.bold = bold
    if color:
        run.font.color.rgb = RGBColor.from_string(color)
    paragraph.paragraph_format.space_after = Pt(2)
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER


def add_money_table(doc, rows, widths):
    table = doc.add_table(rows=1, cols=len(rows[0]))
    table.style = "Table Grid"
    table.autofit = False
    for idx, width in enumerate(widths):
        table.columns[idx].width = Inches(width)

    header = table.rows[0].cells
    for idx, value in enumerate(rows[0]):
        set_cell_text(header[idx], value, bold=True, color="FFFFFF")
        set_cell_shading(header[idx], "155F3B")

    for row in rows[1:]:
        cells = table.add_row().cells
        for idx, value in enumerate(row):
            set_cell_text(cells[idx], value)

    for row in table.rows:
        for cell in row.cells:
            for paragraph in cell.paragraphs:
                for run in paragraph.runs:
                    run.font.name = "Calibri"
                    run.font.size = Pt(10)
    doc.add_paragraph()
    return table


def add_heading(doc, text, level=1):
    paragraph = doc.add_heading(text, level=level)
    for run in paragraph.runs:
        run.font.color.rgb = RGBColor(46, 116, 181)
    return paragraph


doc = Document()
section = doc.sections[0]
section.top_margin = Inches(1)
section.bottom_margin = Inches(1)
section.left_margin = Inches(1)
section.right_margin = Inches(1)
section.header_distance = Inches(0.492)
section.footer_distance = Inches(0.492)

styles = doc.styles
styles["Normal"].font.name = "Calibri"
styles["Normal"].font.size = Pt(11)
styles["Normal"].paragraph_format.space_after = Pt(6)
styles["Normal"].paragraph_format.line_spacing = 1.10

title = doc.add_paragraph()
title.alignment = WD_ALIGN_PARAGRAPH.LEFT
run = title.add_run("Makueni Youth Network Website")
run.bold = True
run.font.size = Pt(24)
run.font.color.rgb = RGBColor(21, 95, 59)

subtitle = doc.add_paragraph()
subtitle_run = subtitle.add_run("Budget Allocation and One-Month Development Workplan")
subtitle_run.font.size = Pt(13)
subtitle_run.font.color.rgb = RGBColor(85, 85, 85)

doc.add_paragraph("Prepared for: Makueni Youth Network")
doc.add_paragraph("Total available budget: KSh 250,000")
doc.add_paragraph("Package: Next.js website + database + blog/events + secure contact form + basic admin dashboard")

add_heading(doc, "Budget Summary", 1)
summary_rows = [
    ["Category", "Amount"],
    ["Development and launch work", "KSh 225,000"],
    ["First month hosting allowance", "KSh 7,500"],
    ["First month maintenance and security support", "KSh 17,500"],
    ["Total", "KSh 250,000"],
]
add_money_table(doc, summary_rows, [4.7, 1.8])

add_heading(doc, "Detailed Budget Allocation", 1)
budget_rows = [
    ["Item", "Description", "Amount"],
    ["Planning and content review", "Confirm pages, features, structure, and content gaps.", "KSh 15,000"],
    ["UI/UX design", "Design homepage, programs, news/events, contact, and admin layouts.", "KSh 30,000"],
    ["Frontend development", "Build responsive public pages in Next.js for desktop and mobile.", "KSh 45,000"],
    ["Database setup", "Create MySQL/MariaDB schema for posts, events, contacts, and admin users.", "KSh 25,000"],
    ["Blog and events module", "Public news/events listing and individual update pages.", "KSh 20,000"],
    ["Basic admin dashboard", "Secure admin login and content posting for news/events.", "KSh 35,000"],
    ["Secure contact form", "Validated contact form with safe server-side handling and storage.", "KSh 15,000"],
    ["Security hardening", "Input validation, protected routes, secure cookies, headers, and environment secrets.", "KSh 15,000"],
    ["Testing and quality checks", "Mobile, desktop, browser, form, database, and admin testing.", "KSh 15,000"],
    ["Deployment setup and handover", "Hosting setup, SSL/domain connection guidance, and basic user handover.", "KSh 10,000"],
    ["Development subtotal", "", "KSh 225,000"],
]
add_money_table(doc, budget_rows, [1.75, 3.7, 1.05])

add_heading(doc, "Hosting and Maintenance Allocation", 1)
ops_rows = [
    ["Item", "Coverage", "Amount"],
    ["First month hosting allowance", "Website hosting and online database allowance for launch month.", "KSh 7,500"],
    ["First month maintenance and security support", "Updates, backups check, security monitoring, small fixes, and launch support.", "KSh 17,500"],
    ["Operations subtotal", "", "KSh 25,000"],
]
add_money_table(doc, ops_rows, [2.1, 3.35, 1.05])

note = doc.add_paragraph()
note.add_run("Recurring charges after the included first month: ").bold = True
note.add_run(
    "estimate KSh 4,500-7,500 per month for hosting/database, plus KSh 15,000-25,000 per month for maintenance and security support depending on workload."
)

add_heading(doc, "One-Month Development Workplan", 1)
workplan_rows = [
    ["Week", "Focus", "Deliverables"],
    ["Week 1", "Planning, content structure, and design direction.", "Confirmed sitemap, content plan, homepage and key page design direction."],
    ["Week 2", "Frontend build and core public pages.", "Home, About, Programs, News/Events, and Contact pages in Next.js."],
    ["Week 3", "Database, admin dashboard, blog/events, and secure contact form.", "MySQL database, admin login, post creation, contact message storage."],
    ["Week 4", "Security checks, testing, content entry, hosting setup, and handover.", "Tested website, launch-ready deployment, basic admin handover."],
]
add_money_table(doc, workplan_rows, [0.9, 2.5, 3.1])

add_heading(doc, "Security and Maintenance Scope", 1)
security_items = [
    "Database credentials stored in environment files, not exposed in browser code.",
    "Server-side form validation and safe database queries.",
    "Secure admin session cookies and protected admin routes.",
    "Basic spam protection for the contact form.",
    "Security headers for safer browser behavior.",
    "Post-launch checks for backups, updates, errors, and small fixes during the first month.",
]
for item in security_items:
    p = doc.add_paragraph(style=None)
    p.style = styles["Normal"]
    p.paragraph_format.left_indent = Inches(0.25)
    p.paragraph_format.first_line_indent = Inches(-0.15)
    p.add_run("- ").bold = True
    p.add_run(item)

add_heading(doc, "Assumptions", 1)
assumptions = [
    "Budget is allocated for a one-month build period.",
    "The existing domain can be reused if the organization already controls it.",
    "Payment gateway integration and advanced donation tracking are not included in this first phase.",
    "Large-scale content writing, photography, and branding redesign can be added as a later phase if needed.",
]
for item in assumptions:
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(0.25)
    p.paragraph_format.first_line_indent = Inches(-0.15)
    p.add_run("- ").bold = True
    p.add_run(item)

footer = section.footer.paragraphs[0]
footer.text = "Makueni Youth Network Website Budget | KSh 250,000"
footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
for run in footer.runs:
    run.font.size = Pt(9)
    run.font.color.rgb = RGBColor(85, 85, 85)

doc.save(OUTPUT)
print(OUTPUT)
