# Blogger widget migration audit

Source: `pipheroes-blog/migration/id/theme-layouts.xml`

This repository is static HTML hosted on GitHub Pages. Blogger server widgets are therefore
recreated with local markup and browser-side JavaScript where possible. Blogger-only services
are documented as integration limitations rather than simulated as working services.

## Source inventory

- 60 `b:widget` declarations: 29 visible and 31 hidden.
- 31 `b:section` declarations.
- Hidden widgets remain hidden; they are not automatically promoted into the public interface.
- The original template has CSS for Google Translate but no Google Translate widget markup or
  loader in the inspected source. It is not counted as a migrated widget.

## Visible widget mapping

| Blogger widget | Static implementation | Status / notes |
| --- | --- | --- |
| Header1 | `index.html` header | Recreated as responsive site header. |
| LinkList1 | `index.html` primary navigation | Recreated as primary navigation. |
| LinkList74 | `index.html` scrolling menu | Recreated as scrolling navigation. |
| Image1 | Hero section | Recreated with local theme imagery. |
| HTML100 | Hero background setting | Applied as static theme presentation. |
| Image6, Image7, Image8, Image81 | Service tiles | Recreated as four service cards. |
| Text56 | Intro section | Recreated as introductory copy. |
| Image145 | Featured image | Recreated with local image asset. |
| Image26, Image13 | Supporting image sections | Recreated with local image assets. |
| Text4 | Why rebate section | Recreated as informational section. |
| Text2 | Cashback guide section | Recreated as informational section. |
| Image21 | How rebate section | Recreated with local image asset. |
| Text1 | Latest articles heading | Recreated above article listing. |
| Blog1 | Main posts listing | Static article links; search filters this local index. |
| Label3 | Jelajahi Topik | Topic links are generated from article titles. |
| PopularPosts1 | Popular Posts | Curated editorial list; no Blogger traffic analytics are available. |
| FeaturedPost1 | Featured Post | Uses the selected article from the local article index. |
| BlogSearch2 | Search | Client-side search across the article cards on this page. |
| HTML11 | Trading tools | Recreated in the footer. |
| HTML4 | Recent articles | Recent article links are present in the footer. |
| LinkList76 | Footer menu | Recreated in the footer navigation. |
| ContactForm1 | Contact fallback | Links to the help page. A static site cannot submit to Blogger's form backend. |

## Hidden widget inventory

The following source widgets have `visible=false` and are intentionally not exposed:

- LinkList71 (Default Variables)
- Text48
- Image80, Image47, Image62, Image73
- Image31 (Pager Games), Image32 (Pager Team), Image34 (Help Center)
- HTML10 (Most Popular Products), HTML5 (Recent, Random or Label)
- Text5 and Image14–Image17 (demo testimonials)
- LinkList78 (Brand Logos)
- HTML9, HTML6, HTML7, HTML2
- Label1, ReportAbuse1, BlogSearch1, BlogArchive1, Profile1, PageList1
- HTML1, Label15, Label25, HTML3

## Blogger service / external integration limitations

- AdSense1 and AdSense2 are marked visible in the source, but no publisher/client or ad-unit
  configuration is supplied in the static project. No ad requests are made.
- ContactForm1 depends on Blogger's backend. The static version links to the help page instead
  of displaying a non-functional form.
- BlogArchive1 is hidden in the source. The static archive summary is derived from article
  URL dates on the home page; it is not a full Blogger archive backend.
- PopularPosts1 is visible, but Blogger's traffic-based ranking data is unavailable. The
  static equivalent is explicitly editorial and must not be represented as analytics ranking.
- Label3 is visible; categories are inferred from article titles because no Blogger label feed
  or structured label metadata is present in the current static article index.
- Google Translate is not a declared widget in the inspected XML. Only its CSS selector exists.
  A Translate button should be added only after confirming the desired provider and behavior.

## Original layout section inventory (31)

1. Theme Options
2. Header Logo
3. Scrolling Menu
4. Main Menu
5. Main Intro
6. Service List
7. Headline Text 01
8. Featured Image
9. Headline Text 02
10. Achievements
11. Info Box 1
12. Info Box 2
13. Info Box 3
14. Background Widget
15. Author Image
16. Headline Text 03
17. Grid Post Section
18. Headline Text 04
19. Featured Posts
20. Headline Text 05
21. Main Testimonials
22. Info Box 4
23. Brand Logos
24. Headline Text 06
25. Main Posts
26. Sidebar Right
27. Section (Left)
28. Section (Center)
29. Section (Right)
30. Menu Footer
31. Hidden Widgets

## Validation notes

The migration uses local browser-side behavior and does not require a database or a build system.
The generated category, popular, featured, and archive widgets are limited to links available in
the home page's current article index. A future content index can make these widgets site-wide
without scraping or guessing article metadata.
