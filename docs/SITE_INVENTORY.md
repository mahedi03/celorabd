# Celero BD Website Inventory & Redesign Architecture

**Source Website:** `https://celerobd.com/`  
**Design Specification:** `adyen.design.md` (Near-black `#001222` canvas, scarce `#00d16a` mint voltage, `Inter` Variable weights `436 / 452 / 484 / 496`, `JetBrains Mono` 12px uppercase eyebrows with 8px square mint indicator dot, single `6px` border radius, dark-to-light alternating band rhythm).

## Verified Corporate Identity & Contact Details

- **Organization:** Celero Group / Celero Limited (`celerobd.com`)
- **Tagline / Philosophy:** "Successful transformation of technology depends on understanding customers' behavior."
- **Address:** Apt: 2A, House: 63, Road: 1, Block: I, Banani, Dhaka 1213, Bangladesh
- **Phone:** `+880 1844-495600`
- **Email:** `info@celerobd.com`
- **LinkedIn:** `https://linkedin.com/company/celero-limited`
- **Pure Lives External Portal:** `https://sabujuddyog.com/`
- **Clients:** Nagad, Total, Mobil, Shell

## Page Inventory & Component Map

| Route | Page Title | Dedicated Component Directory | Sections |
|---|---|---|---|
| `/` | Celero Group — Technology-Driven Distribution & Digital Platforms | `src/components/pages/home/` | `Hero`, `AboutSection`, `AssociatedCompanies`, `Strengths`, `WorkPrinciples`, `DistributionArea`, `ClientSection`, `CTASection` |
| `/founder-and-management` | Founder & Management | `src/components/pages/founder-management/` | `Hero`, `FounderSection`, `BookHighlight`, `ManagementSection` |
| `/sbus` | Strategic Business Units (SBUs) | `src/components/pages/sbus/` | `Hero`, `BusinessUnits`, `SynergySection` |
| `/celero-lives` | Celero Lives Ltd. | `src/components/pages/celero-lives/` | `Hero`, `Overview`, `Achievements`, `PartnerActivities` |
| `/shetu-digital` | Shetu Digital Ltd. | `src/components/pages/shetu-digital/` | `Hero`, `Overview`, `StrategicPartnerships` |
| `/pure-lives` | Pure Lives Ltd. | `src/components/pages/pure-lives/` | `Hero`, `Overview`, `Achievements`, `EcommerceSection` |
| `/media` | Media & Gallery | `src/components/pages/media/` | `Hero`, `MediaGallery` (12 verified events, 36 photos, interactive category/event filter & lightbox) |
| `/career` | Career | `src/components/pages/career/` | `Hero`, `OpenPositions`, `ApplicationForm` |
| `/contact` | Contact | `src/components/pages/contact/` | `Hero`, `ContactInformation`, `ContactForm`, `LocationSection` |

## Content Integrity Notes

- Leftover WordPress theme placeholder data found on the original site (`alisontyler@gmail.com`, `+123 456 7890` on Founder & Management) has been intentionally excluded.
- On the Career page, the original site listed generic placeholders ("Post 1", "Post 2") alongside an application form (Name, Email, Position Name, Upload CV). We preserve the career application workflow and clearly present open-application guidance without inventing fake job titles or salaries.
- All verified metrics (Celero Lives: `$2,587 M` total transaction, `$1,748 M` agent rebalancing, `$93 M` merchant & utility payment, `14,000` daily serve agents; Pure Lives: `$700 K` secondary sales, `20,000+` total customers served; Management: `228+` years collective experience, `500+` team members, `29+` years founder experience) are preserved verbatim.
