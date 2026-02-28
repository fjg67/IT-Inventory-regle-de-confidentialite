/**
 * IT-Inventory — Translations (English)
 * i18n system: all translatable elements use data-i18n="key" attributes.
 * French is the default language embedded in HTML.
 * This file provides English translations.
 */

const APP_TRANSLATIONS = {
    en: {
        // ============================================================
        // COMMON — Navigation (shared across all pages)
        // ============================================================
        'nav.privacy': 'Privacy',
        'nav.terms': 'Terms',
        'nav.legal': 'Legal Notice',
        'nav.contact': 'Contact',
        'nav.mobile.privacy': 'Privacy Policy',
        'nav.mobile.terms': 'Terms of Use',
        'nav.mobile.legal': 'Legal Notice',
        'nav.mobile.contact': 'Contact',

        // ============================================================
        // COMMON — Footer (shared across all pages)
        // ============================================================
        'footer.brand.desc': 'Professional IT stock management.<br>Designed for field teams.',
        'footer.legal.title': 'Legal',
        'footer.legal.privacy': 'Privacy Policy',
        'footer.legal.terms': 'Terms of Use',
        'footer.legal.legal': 'Legal Notice',
        'footer.support.title': 'Support',
        'footer.support.contact': 'Contact',
        'footer.support.tech': 'Technical Support',
        'footer.app.title': 'Application',
        'footer.app.store': 'Google Play Store',
        'footer.app.docs': 'Documentation',
        'footer.bottom.rights': '&copy; 2026 IT-Inventory. All rights reserved.',
        'footer.bottom.made': 'Made with care for IT professionals',

        // ============================================================
        // COMMON — TOC
        // ============================================================
        'toc.title': 'Table of Contents',
        'toc.search': 'Search…',

        // ============================================================
        // INDEX — Privacy Policy
        // ============================================================
        'index.hero.badge': 'GDPR Compliant',
        'index.hero.title': 'Privacy<br><span class="gradient-text">Policy</span>',
        'index.hero.subtitle': 'IT-Inventory is committed to protecting your personal data. Learn how we collect, use and secure your information.',
        'index.hero.meta.date': 'Last updated: February 28, 2026',
        'index.hero.meta.version': 'Version 1.0',

        // TOC links
        'index.toc.introduction': 'Introduction',
        'index.toc.donnees': 'Data Collected',
        'index.toc.finalites': 'Processing Purposes',
        'index.toc.base': 'Legal Basis',
        'index.toc.conservation': 'Data Retention',
        'index.toc.droits': 'Your Rights',
        'index.toc.securite': 'Security',
        'index.toc.cookies': 'Cookies',
        'index.toc.modifications': 'Changes',
        'index.toc.contact': 'Contact',

        // Section 01 — Introduction
        'index.s1.number': 'Section 01',
        'index.s1.title': 'Introduction',
        'index.s1.p1': 'Welcome to <strong>IT-Inventory</strong>, the professional IT stock management mobile application. Protecting your personal data is our absolute priority.',
        'index.s1.p2': 'This Privacy Policy describes how we collect, use, store and protect your personal information when you use our application, in compliance with the General Data Protection Regulation (GDPR) and the French Data Protection Act.',
        'index.s1.info.title': 'GDPR Compliance',
        'index.s1.info.text': 'Our data processing is fully compliant with the General Data Protection Regulation (EU) 2016/679.',

        // Section 02 — Données collectées
        'index.s2.number': 'Section 02',
        'index.s2.title': 'Data Collected',
        'index.s2.h3.1': '2.1 Identification Data',
        'index.s2.li1': 'Technician ID number',
        'index.s2.li2': 'First and last name',
        'index.s2.li3': 'Email address (optional)',
        'index.s2.li4': 'Role within the organization',
        'index.s2.h3.2': '2.2 Usage Data',
        'index.s2.li5': 'Stock movement history',
        'index.s2.li6': 'Scanned and viewed items',
        'index.s2.li7': 'Login date and time',
        'index.s2.li8': 'Work site / location',
        'index.s2.h3.3': '2.3 Technical Data',
        'index.s2.li9': 'Device model (e.g., Zebra TC22)',
        'index.s2.li10': 'Application version',
        'index.s2.li11': 'Error and performance logs',
        'index.s2.li12': 'IP address (for synchronization)',
        'index.s2.warn.title': 'Sensitive Data',
        'index.s2.warn.text': 'We do <strong>not</strong> collect any banking, biometric or health data.',

        // Section 03 — Finalités
        'index.s3.number': 'Section 03',
        'index.s3.title': 'Processing Purposes',
        'index.s3.p1': 'Your data is collected solely for the following purposes:',
        'index.s3.card1.title': 'Stock Management',
        'index.s3.card1.text': 'Movement tracking, inventories and equipment traceability',
        'index.s3.card2.title': 'Authentication',
        'index.s3.card2.text': 'Securing application access and managing roles',
        'index.s3.card3.title': 'Statistics',
        'index.s3.card3.text': 'Usage analytics, reports and dashboards',
        'index.s3.card4.title': 'Technical Support',
        'index.s3.card4.text': 'Troubleshooting, diagnostics and user assistance',

        // Section 04 — Base légale
        'index.s4.number': 'Section 04',
        'index.s4.title': 'Legal Basis for Processing',
        'index.s4.p1': 'The processing of your data is based on the following legal grounds:',
        'index.s4.th1': 'Data Type',
        'index.s4.th2': 'Legal Basis',
        'index.s4.td1': 'Identification data',
        'index.s4.td2': 'Contract performance (application use)',
        'index.s4.td3': 'Movement history',
        'index.s4.td4': 'Legitimate interest (stock traceability)',
        'index.s4.td5': 'Technical logs',
        'index.s4.td6': 'Legitimate interest (security and performance)',
        'index.s4.td7': 'Cookies (if applicable)',
        'index.s4.td8': 'Consent',

        // Section 05 — Conservation
        'index.s5.number': 'Section 05',
        'index.s5.title': 'Data Retention',
        'index.s5.p1': 'Your data is retained for the following periods:',
        'index.s5.tl1.title': 'Active data',
        'index.s5.tl1.text': 'For the entire duration of application use',
        'index.s5.tl2.title': 'Archived data',
        'index.s5.tl2.text': '3 years after the last login, in accordance with legal accounting obligations',
        'index.s5.tl3.title': 'Permanent deletion',
        'index.s5.tl3.text': 'After 3 years of inactivity or upon explicit user request',

        // Section 06 — Droits
        'index.s6.number': 'Section 06',
        'index.s6.title': 'Your Rights',
        'index.s6.p1': 'In accordance with the GDPR (Articles 15 to 22), you have the following rights:',
        'index.s6.r1.title': '✓ Right of access',
        'index.s6.r1.text': 'Obtain a copy of your personal data held by IT-Inventory',
        'index.s6.r2.title': '✓ Right to rectification',
        'index.s6.r2.text': 'Correct any inaccurate or incomplete data at any time',
        'index.s6.r3.title': '✓ Right to erasure',
        'index.s6.r3.text': 'Request the permanent deletion of your personal data',
        'index.s6.r4.title': '✓ Right to portability',
        'index.s6.r4.text': 'Retrieve your data in a structured, machine-readable format',
        'index.s6.r5.title': '✓ Right to object',
        'index.s6.r5.text': 'Object to certain processing of your personal data',
        'index.s6.r6.title': '✓ Right to restriction',
        'index.s6.r6.text': 'Temporarily restrict the processing of your data',
        'index.s6.cta.title': 'Exercise Your Rights',
        'index.s6.cta.text': 'To exercise any of these rights, contact us at the address below. We will respond within 30 days.',
        'index.s6.cta.btn': 'florian.jove.garcia@gmail.com',

        // Section 07 — Sécurité
        'index.s7.number': 'Section 07',
        'index.s7.title': 'Data Security',
        'index.s7.p1': 'We implement the following technical and organizational security measures:',
        'index.s7.sec1.title': 'Data encryption',
        'index.s7.sec1.text': 'All data in transit is encrypted via HTTPS/TLS 1.3. Sensitive data at rest is also encrypted.',
        'index.s7.sec2.title': 'Secure access',
        'index.s7.sec2.text': 'Strong authentication, granular permission management and access logging.',
        'index.s7.sec3.title': 'Backups and redundancy',
        'index.s7.sec3.text': 'Regular automated backups with geographic redundancy to ensure data availability.',

        // Section 08 — Cookies
        'index.s8.number': 'Section 08',
        'index.s8.title': 'Cookies and Similar Technologies',
        'index.s8.p1': 'The IT-Inventory application does <strong>not use any cookies</strong> in its native mobile version.',
        'index.s8.p2': 'Only local session data (secure storage on the device via Keychain/Keystore) is used to maintain your login and user preferences.',
        'index.s8.info.title': 'No third-party trackers',
        'index.s8.info.text': 'No third-party advertising or analytics tracking SDK is integrated into the application.',

        // Section 09 — Modifications
        'index.s9.number': 'Section 09',
        'index.s9.title': 'Changes to this Policy',
        'index.s9.p1': 'We reserve the right to modify this Privacy Policy at any time to adapt to legal, regulatory or functional changes.',
        'index.s9.p2': 'In the event of a substantial change, you will be notified by:',
        'index.s9.li1': 'A notification within the application',
        'index.s9.li2': 'An email (if you provided your address)',
        'index.s9.li3': 'An update to the "Last updated" date at the top of this page',
        'index.s9.p3': 'Continued use of the application after modification constitutes acceptance of the new terms.',

        // Section 10 — Contact
        'index.s10.number': 'Section 10',
        'index.s10.title': 'Contact Us',
        'index.s10.p1': 'For any questions about your personal data or this policy:',
        'index.s10.card1.title': 'Email',
        'index.s10.card2.title': 'DPO',
        'index.s10.card3.title': 'Address',
        'index.s10.card3.text': 'IT-Inventory<br>[Your address]<br>[Postal code] [City]<br>France',
        'index.s10.info.title': 'Complaint to CNIL',
        'index.s10.info.text': 'If you believe your rights are not being respected, you can file a complaint with the French Data Protection Authority (CNIL): <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>',

        // ============================================================
        // TERMS — Conditions Générales d'Utilisation
        // ============================================================
        'terms.hero.badge': 'Legal Document',
        'terms.hero.title': 'Terms and<br><span class="gradient-text">Conditions</span>',
        'terms.hero.subtitle': 'Please read these terms carefully before using the IT-Inventory application.',
        'terms.hero.meta.date': 'Last updated: February 28, 2026',
        'terms.hero.meta.version': 'Version 1.0',

        // TOC
        'terms.toc.objet': 'Purpose',
        'terms.toc.acceptation': 'Acceptance',
        'terms.toc.description': 'Service Description',
        'terms.toc.acces': 'Access and Account',
        'terms.toc.utilisation': 'Authorized Use',
        'terms.toc.propriete': 'Intellectual Property',
        'terms.toc.responsabilite': 'Liability',
        'terms.toc.suspension': 'Suspension and Termination',
        'terms.toc.droit': 'Applicable Law',
        'terms.toc.contact': 'Contact',

        // Section 01 — Objet
        'terms.s1.number': 'Article 01',
        'terms.s1.title': 'Purpose',
        'terms.s1.p1': 'These Terms and Conditions of Use (hereinafter "Terms") define the conditions for accessing and using the <strong>IT-Inventory</strong> mobile application (hereinafter "the Application"), published by IT-Inventory (hereinafter "the Publisher").',
        'terms.s1.p2': 'The Application is a professional IT stock management tool designed for technicians, administrators and IT equipment managers.',

        // Section 02 — Acceptation
        'terms.s2.number': 'Article 02',
        'terms.s2.title': 'Acceptance of Terms',
        'terms.s2.p1': 'Using the Application implies full and unconditional acceptance of these Terms. By accessing the Application, you acknowledge having read and accept these Terms without reservation.',
        'terms.s2.p2': 'If you do not accept these terms, you must not use the Application.',
        'terms.s2.info.title': 'Terms Updates',
        'terms.s2.info.text': 'The Publisher reserves the right to modify the Terms at any time. Users will be notified of any changes via the Application.',

        // Section 03 — Description
        'terms.s3.number': 'Article 03',
        'terms.s3.title': 'Service Description',
        'terms.s3.p1': 'IT-Inventory offers the following features:',
        'terms.s3.card1.title': 'Barcode Scanning',
        'terms.s3.card1.text': 'Quick equipment identification via built-in scanner',
        'terms.s3.card2.title': 'Movement Management',
        'terms.s3.card2.text': 'Entries, exits, transfers and stock inventories',
        'terms.s3.card3.title': 'Synchronization',
        'terms.s3.card3.text': 'Real-time data synchronization with the server',
        'terms.s3.card4.title': 'Reports',
        'terms.s3.card4.text': 'Detailed dashboards and analytical reports',
        'terms.s3.p2': 'The Publisher reserves the right to evolve the Application\'s features, add or remove them, without any compensation being due.',

        // Section 04 — Accès
        'terms.s4.number': 'Article 04',
        'terms.s4.title': 'Access and User Account',
        'terms.s4.h3.1': '4.1 Account Creation',
        'terms.s4.p1': 'Access to the Application requires creating a user account. Each user is assigned a unique ID number by their organization\'s administrator.',
        'terms.s4.h3.2': '4.2 Account Responsibility',
        'terms.s4.p2': 'You are responsible for the confidentiality of your login credentials. Any activity performed from your account is presumed to have been done by you.',
        'terms.s4.h3.3': '4.3 Security',
        'terms.s4.p3': 'If you suspect unauthorized use of your account, you must immediately inform your administrator and the Publisher.',

        // Section 05 — Utilisation
        'terms.s5.number': 'Article 05',
        'terms.s5.title': 'Authorized Use',
        'terms.s5.p1': 'The user agrees to:',
        'terms.s5.li1': 'Use the Application only within the professional scope defined by their organization',
        'terms.s5.li2': 'Not attempt to circumvent the Application\'s security measures',
        'terms.s5.li3': 'Not reproduce, copy or distribute the Application without authorization',
        'terms.s5.li4': 'Provide accurate and up-to-date information',
        'terms.s5.li5': 'Respect the rights of other users',
        'terms.s5.warn.title': 'Prohibited Uses',
        'terms.s5.warn.text': 'Any abusive, fraudulent or illegal use may result in immediate account suspension.',

        // Section 06 — Propriété intellectuelle
        'terms.s6.number': 'Article 06',
        'terms.s6.title': 'Intellectual Property',
        'terms.s6.p1': 'All elements constituting the Application (source code, design, logos, texts, images, databases) are protected by intellectual property law and belong exclusively to the Publisher.',
        'terms.s6.p2': 'Any reproduction, representation, modification or exploitation of all or part of the Application, by any means whatsoever, is strictly prohibited without prior written authorization from the Publisher.',

        // Section 07 — Responsabilité
        'terms.s7.number': 'Article 07',
        'terms.s7.title': 'Limitation of Liability',
        'terms.s7.p1': 'The Publisher strives to ensure the availability and proper functioning of the Application, without however being able to guarantee permanent and uninterrupted availability.',
        'terms.s7.p2': 'The Publisher shall not be held liable for:',
        'terms.s7.li1': 'Service interruptions for maintenance or updates',
        'terms.s7.li2': 'Malfunctions related to the user\'s device or network connection',
        'terms.s7.li3': 'Data loss resulting from non-compliant use',
        'terms.s7.li4': 'Indirect damages resulting from the use of the Application',
        'terms.s7.p3': 'The Application is provided "as is". The Publisher does not guarantee the absence of bugs or errors, although every effort is made to ensure service quality.',

        // Section 08 — Suspension
        'terms.s8.number': 'Article 08',
        'terms.s8.title': 'Suspension and Termination',
        'terms.s8.p1': 'The Publisher may suspend or terminate a user\'s access to the Application in case of non-compliance with these Terms, particularly in case of:',
        'terms.s8.li1': 'Abusive or fraudulent use',
        'terms.s8.li2': 'Breach of Application security',
        'terms.s8.li3': 'Non-compliance with professional obligations related to use',
        'terms.s8.li4': 'Request from the employing organization',
        'terms.s8.p2': 'Users may request the deletion of their account at any time by contacting their administrator or the Publisher.',

        // Section 09 — Droit applicable
        'terms.s9.number': 'Article 09',
        'terms.s9.title': 'Applicable Law and Jurisdiction',
        'terms.s9.p1': 'These Terms are governed by French law. In the event of a dispute relating to the interpretation or execution hereof, the parties shall endeavor to reach an amicable solution.',
        'terms.s9.p2': 'Failing an amicable agreement, the competent courts shall be those within the jurisdiction of the Publisher\'s registered office, unless otherwise provided by law.',

        // Section 10 — Contact
        'terms.s10.number': 'Article 10',
        'terms.s10.title': 'Contact',
        'terms.s10.p1': 'For any questions regarding these Terms:',
        'terms.s10.cta.title': 'Contact Us',
        'terms.s10.cta.text': 'Our team is available to answer your questions.',
        'terms.s10.cta.btn': 'Contact Page',

        // ============================================================
        // LEGAL — Mentions Légales
        // ============================================================
        'legal.hero.badge': 'Legal Obligation',
        'legal.hero.title': 'Legal<br><span class="gradient-text">Notice</span>',
        'legal.hero.subtitle': 'Legal information in accordance with Article 6 of Law No. 2004-575 of June 21, 2004 on confidence in the digital economy.',
        'legal.hero.meta.date': 'Last updated: February 28, 2026',

        // TOC
        'legal.toc.editeur': 'Site Publisher',
        'legal.toc.hebergeur': 'Host',
        'legal.toc.directeur': 'Publication Director',
        'legal.toc.pi': 'Intellectual Property',
        'legal.toc.donnees': 'Personal Data',
        'legal.toc.liens': 'Hyperlinks',
        'legal.toc.credits': 'Credits',

        // Section 01 — Éditeur
        'legal.s1.number': 'Article 01',
        'legal.s1.title': 'Site Publisher',
        'legal.s1.p1': 'This site is published by:',
        'legal.s1.card.title': 'IT-Inventory',
        'legal.s1.card.text': '<strong>Legal form:</strong> [To be completed]<br><strong>Registered office:</strong> [Full address]<br><strong>SIRET:</strong> [SIRET number]<br><strong>Share capital:</strong> [Amount] €<br><strong>Email:</strong> <a href="mailto:florian.jove.garcia@gmail.com">florian.jove.garcia@gmail.com</a><br><strong>Phone:</strong> [Phone number]',
        'legal.s1.info.title': 'Important',
        'legal.s1.info.text': 'Remember to fill in the fields in brackets with your actual information before publishing.',

        // Section 02 — Hébergeur
        'legal.s2.number': 'Article 02',
        'legal.s2.title': 'Host',
        'legal.s2.p1': 'The site is hosted by:',
        'legal.s2.card.title': 'GitHub Pages',
        'legal.s2.card.text': '<strong>Company name:</strong> GitHub, Inc.<br><strong>Address:</strong> 88 Colin P Kelly Jr St, San Francisco, CA 94107, United States<br><strong>Website:</strong> <a href="https://github.com" target="_blank" rel="noopener noreferrer">github.com</a>',

        // Section 03 — Directeur
        'legal.s3.number': 'Article 03',
        'legal.s3.title': 'Publication Director',
        'legal.s3.p1': 'The publication director of this site is:',
        'legal.s3.p2': '<strong>[First Name Last Name]</strong><br>In the capacity of [Position]<br>Email: <a href="mailto:florian.jove.garcia@gmail.com">florian.jove.garcia@gmail.com</a>',

        // Section 04 — PI
        'legal.s4.number': 'Article 04',
        'legal.s4.title': 'Intellectual Property',
        'legal.s4.p1': 'All content on this site (texts, images, logos, icons, sounds, software, layout, database) is the exclusive property of the Publisher or its partners and is protected by French and international intellectual property laws.',
        'legal.s4.p2': 'Any reproduction, representation, modification, publication, adaptation of all or part of the site elements, by any means or process, is prohibited without prior written authorization from the Publisher.',
        'legal.s4.p3': 'Any unauthorized exploitation of the site or any element it contains will be considered as counterfeiting and prosecuted in accordance with articles L.335-2 et seq. of the Intellectual Property Code.',

        // Section 05 — Données personnelles
        'legal.s5.number': 'Article 05',
        'legal.s5.title': 'Personal Data',
        'legal.s5.p1': 'In accordance with the General Data Protection Regulation (GDPR) and the French "Data Protection Act" of January 6, 1978, you have rights over your personal data.',
        'legal.s5.p2': 'To learn more about the collection and processing of your data, please consult our <a href="index.html">Privacy Policy</a>.',
        'legal.s5.p3': 'To exercise your rights (access, rectification, erasure, portability, objection, restriction), contact us at: <a href="mailto:florian.jove.garcia@gmail.com">florian.jove.garcia@gmail.com</a>',
        'legal.s5.info.title': 'CNIL',
        'legal.s5.info.text': 'You may also file a complaint with the CNIL (French Data Protection Authority): <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>',

        // Section 06 — Liens
        'legal.s6.number': 'Article 06',
        'legal.s6.title': 'Hyperlinks',
        'legal.s6.p1': 'The site may contain hyperlinks to other websites. The Publisher has no control over the content of these third-party sites and disclaims all responsibility for their content or their personal data protection practices.',
        'legal.s6.p2': 'The creation of hyperlinks to this site is subject to the Publisher\'s prior authorization.',

        // Section 07 — Crédits
        'legal.s7.number': 'Article 07',
        'legal.s7.title': 'Credits',
        'legal.s7.p1': '<strong>Design and development:</strong> IT-Inventory Team<br><strong>Typography:</strong> Sora & DM Sans (Google Fonts)<br><strong>Icons:</strong> Heroicons (MIT License)<br><strong>Hosting:</strong> GitHub Pages',

        // ============================================================
        // CONTACT
        // ============================================================
        'contact.hero.badge': 'Support',
        'contact.hero.title': 'Contact<br><span class="gradient-text">Us</span>',
        'contact.hero.subtitle': 'A question, a data-related request or a technical issue? Our team is here to help.',

        // Section — Coordonnées
        'contact.s1.number': 'Our Details',
        'contact.s1.title': 'How to Reach Us',
        'contact.card1.title': 'General Support',
        'contact.card1.text': 'Response within 24-48 business hours',
        'contact.card2.title': 'Personal Data',
        'contact.card2.text': 'GDPR, access rights, deletion',
        'contact.card3.title': 'DPO',
        'contact.card3.text': 'Data Protection Officer',

        // Section — Form
        'contact.s2.number': 'Form',
        'contact.s2.title': 'Send Us a Message',
        'contact.form.name': 'Full Name *',
        'contact.form.name.placeholder': 'John Doe',
        'contact.form.email': 'Email Address *',
        'contact.form.email.placeholder': 'john.doe@email.com',
        'contact.form.subject': 'Subject *',
        'contact.form.subject.default': 'Select a subject',
        'contact.form.subject.support': 'Technical support',
        'contact.form.subject.privacy': 'Personal data / GDPR',
        'contact.form.subject.bug': 'Report a bug',
        'contact.form.subject.feature': 'Feature suggestion',
        'contact.form.subject.partnership': 'Partnership',
        'contact.form.subject.other': 'Other',
        'contact.form.message': 'Message *',
        'contact.form.message.placeholder': 'Describe your request in detail…',
        'contact.form.submit': 'Send Message',
        'contact.form.info.title': 'Response Time',
        'contact.form.info.text': 'We commit to responding to any request within 48 business hours. For personal data requests (GDPR), the legal deadline is 30 days.',

        // Section — Address
        'contact.s3.number': 'Address',
        'contact.s3.title': 'Postal Address',
        'contact.address.title': 'IT-Inventory',
        'contact.address.text': '[Your address]<br>[Postal code] [City]<br>France',

        // ============================================================
        // FORM VALIDATION MESSAGES
        // ============================================================
        'form.error.required': 'Please fill in all required fields.',
        'form.error.email': 'Please enter a valid email address.',
        'form.sending': 'Sending…',
        'form.success': 'Message sent successfully! We will get back to you as soon as possible.'
    }
};
