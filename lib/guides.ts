export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "example"; label: string; lines: string[] };

export interface Guide {
  slug: string;
  title: string;
  description: string;
  updated: string; // ISO date
  readMinutes: number;
  blocks: Block[];
}

export const GUIDES: Guide[] = [
  {
    slug: "how-to-write-a-job-application-email",
    title: "How to Write a Job Application Email That Gets Read",
    description:
      "A step-by-step structure for writing a short, specific job application email, with a full example you can adapt.",
    updated: "2026-12-01",
    readMinutes: 7,
    blocks: [
      {
        type: "p",
        text: "A recruiter who opens your job application email decides in a few seconds whether to keep reading. They are usually looking at a full inbox, a spreadsheet of candidates and a list of other tasks. The email is not the place to tell your whole career story. Its job is to make the reader think, \"this person fits the role, and it is easy to see why,\" and then to get them to open your resume.",
      },
      { type: "h2", text: "Start with the right recipient" },
      {
        type: "p",
        text: "Before you write anything, check where the email is going. If the job post lists a named hiring manager or recruiter, write to that person. If it lists a shared address such as careers@ or jobs@, that is fine, but it means your subject line and first sentence matter even more because nobody is waiting for your message in particular. Never send the same email to several companies at once with all addresses visible, and double check the company name in the greeting if you reuse a draft.",
      },
      { type: "h2", text: "The five-part structure" },
      {
        type: "ol",
        items: [
          "Subject line: the role and your name, so the email can be found later. For example, \"Application: Frontend Engineer, Priya Nair\".",
          "Greeting: use the person's name when you have it. \"Hello Daniel,\" is better than \"To whom it may concern,\".",
          "Opening line: say which role you are applying for and where you saw it, in one sentence.",
          "Two or three sentences of evidence: connect the most relevant things you have done to what the job post asks for.",
          "Close: say what is attached, say you would welcome a conversation, and sign off with your name and contact details.",
        ],
      },
      { type: "h2", text: "Write the evidence paragraph around the job post" },
      {
        type: "p",
        text: "This is the part most applicants get wrong. They list adjectives (\"hard-working, passionate, a fast learner\") instead of facts. Read the job post and pick the two or three requirements that look most important, usually the ones mentioned first or repeated. Then point to something you have already done that matches each one, with a number or an outcome if you have one. \"I rebuilt the checkout flow in React, which cut abandoned carts by 14%\" tells the reader far more than \"I have strong React skills.\"",
      },
      { type: "h2", text: "Keep it short" },
      {
        type: "p",
        text: "Aim for 120 to 200 words in the body. If a reader has to scroll on a phone, it is too long. Details that do not fit belong in your resume, which is the attachment you are asking them to open. Use plain paragraphs, not bullet lists with bold headings, and avoid fancy formatting, images in the body or a large signature block, which can look like marketing mail and sometimes trigger spam filters.",
      },
      { type: "h2", text: "A complete example" },
      {
        type: "example",
        label: "Example application email",
        lines: [
          "Subject: Application: Data Analyst, Marcus Webb",
          "",
          "Hello Elena,",
          "",
          "I'm applying for the Data Analyst role I saw on your careers page. The post mentions SQL, dashboarding and working with non-technical teams, which is most of what I have done for the last three years at a regional retailer.",
          "",
          "I built the weekly sales dashboard in Looker that the store managers now use to plan staffing, and I wrote the SQL models behind it. When managers asked questions the dashboard could not answer, I ran short workshops so they could explore the data themselves, which reduced one-off report requests by about a third.",
          "",
          "My resume is attached. I would be glad to talk about how I could help your analytics team.",
          "",
          "Thanks for your time,",
          "Marcus Webb",
          "marcus@example.com | 555-0142 | linkedin.com/in/marcuswebb",
        ],
      },
      { type: "h2", text: "Check before you send" },
      {
        type: "ul",
        items: [
          "Is the file attached, and is its name sensible (for example Marcus-Webb-Resume.pdf)?",
          "Is the company name and the role title spelled correctly everywhere?",
          "Did you read it out loud once? Awkward sentences are easy to hear and hard to see.",
          "Does the email still make sense if the reader never opens the attachment?",
        ],
      },
      {
        type: "p",
        text: "A good application email is boring in the best way: clear, specific and easy to act on. If you are applying to many roles, keep a base version of this structure and rewrite the evidence paragraph for every job. That one paragraph is where your odds improve.",
      },
    ],
  },
  {
    slug: "job-application-email-subject-lines",
    title: "Job Application Email Subject Lines: 25 Examples and What Works",
    description:
      "How to write a subject line that gets your application opened, plus examples for applications, referrals and follow-ups.",
    updated: "2026-12-01",
    readMinutes: 5,
    blocks: [
      {
        type: "p",
        text: "The subject line is the first thing a hiring manager sees, and for some people it is the only thing they see before deciding whether to open the message. It also decides whether your email can be found again next week when someone searches the inbox for the role title. A good subject line is clear, specific and plain.",
      },
      { type: "h2", text: "What a good subject line includes" },
      {
        type: "ul",
        items: [
          "The exact job title from the posting, or the reference number if one is given.",
          "Your full name, so the message is easy to match to your resume.",
          "Nothing else that sounds like sales: no all caps, no exclamation marks, no \"urgent\".",
        ],
      },
      {
        type: "p",
        text: "Many companies ask for a specific format, for example \"Application – Job ID 4821 – Your Name\". If the job post gives one, copy it exactly. Automated filters sometimes sort mail by subject, and an application that ignores the instruction can go unread.",
      },
      { type: "h2", text: "Standard application subject lines" },
      {
        type: "ul",
        items: [
          "Application: Marketing Coordinator, Dana Okafor",
          "Marketing Coordinator application – Dana Okafor",
          "Applying for Senior Backend Engineer (Job ID 2207) – Dana Okafor",
          "Dana Okafor – Customer Support Specialist application",
          "Application for Office Manager position, Dana Okafor",
          "Junior Designer role: portfolio and resume from Dana Okafor",
          "Operations Analyst opening: Dana Okafor",
        ],
      },
      { type: "h2", text: "When someone referred you" },
      {
        type: "p",
        text: "A referral is the strongest thing you can put in a subject line, because it gives the reader a reason to open the message before anything else. Name the person, but only if they have agreed to be mentioned.",
      },
      {
        type: "ul",
        items: [
          "Referred by Sam Torres: Product Manager application, Dana Okafor",
          "Sam Torres suggested I apply: Data Engineer role",
          "Application for Account Executive (referred by Priya Nair)",
          "Following my conversation with Sam Torres: Project Coordinator role",
        ],
      },
      { type: "h2", text: "Subject lines for a speculative email" },
      {
        type: "p",
        text: "If there is no open position and you are writing to ask about opportunities, say that honestly and say what you can do. Vague subjects such as \"Hello\" or \"Quick question\" tend to be ignored.",
      },
      {
        type: "ul",
        items: [
          "Experienced UX researcher interested in your design team",
          "Question about junior developer openings at Northwind",
          "Interested in data roles at Northwind – three years in healthcare analytics",
          "Introduction: logistics coordinator with warehouse and ERP experience",
        ],
      },
      { type: "h2", text: "Follow-up subject lines" },
      {
        type: "p",
        text: "When you follow up, reply on the original thread if you can, so the earlier message is visible below yours. Keep the original subject and let your email client add \"Re:\". If you start a new thread, mention the date or the role.",
      },
      {
        type: "ul",
        items: [
          "Re: Application: Marketing Coordinator, Dana Okafor",
          "Following up: Senior Backend Engineer application (sent 3 December)",
          "Checking in on my application for Customer Support Specialist",
          "Thank you for the interview – Operations Analyst role",
        ],
      },
      { type: "h2", text: "Subject lines to avoid" },
      {
        type: "ul",
        items: [
          "\"Job application\" with nothing else, which is impossible to search for later.",
          "\"URGENT: hire me\" or any pressure tactic.",
          "A subject that is longer than a phone screen, usually over 60 characters.",
          "Subject lines with jokes or gimmicks, unless you are applying to a role where that style is the job.",
        ],
      },
      {
        type: "p",
        text: "If you are unsure, use the safest format: role title, a separator and your name. It is not creative, but it is what hiring teams expect to see.",
      },
    ],
  },
  {
    slug: "how-to-follow-up-after-applying-for-a-job",
    title: "How to Follow Up After Applying for a Job (With Email Templates)",
    description:
      "When to follow up on a job application, how often, and what to say, with short templates for each stage.",
    updated: "2026-12-01",
    readMinutes: 6,
    blocks: [
      {
        type: "p",
        text: "Sending an application and hearing nothing is one of the most common frustrations in a job search. Silence usually does not mean rejection. Hiring teams are often busy, waiting for a deadline or still deciding how many people to interview. A polite follow-up can bring your application back to the top of someone's mind, and it shows that you are genuinely interested. Done badly, it can come across as pushy. The difference is mostly timing and tone.",
      },
      { type: "h2", text: "When to follow up" },
      {
        type: "ul",
        items: [
          "If the post gives a timeline (\"we will contact shortlisted candidates within two weeks\"), wait until that period has passed, then send one follow-up.",
          "If there is no timeline, wait about one week after applying.",
          "After an interview, send a thank-you note within 24 hours, then follow up about a week after the date they told you to expect a decision.",
          "If you still hear nothing after two follow-ups, move on. A third message rarely helps.",
        ],
      },
      { type: "h2", text: "What a good follow-up does" },
      {
        type: "p",
        text: "It is short, it reminds the reader who you are, and it makes a reply easy. Reply to your original email so that the reader sees the earlier message and your resume below your note. Add one new piece of value if you can, such as a recent project, an article about the company or a result you have achieved since you applied. Avoid language such as \"I am just checking in because I haven't heard back,\" which gives the reader nothing to react to.",
      },
      { type: "h2", text: "Template 1: one week after applying" },
      {
        type: "example",
        label: "Follow-up after applying",
        lines: [
          "Subject: Re: Application: Marketing Coordinator, Dana Okafor",
          "",
          "Hello Elena,",
          "",
          "I wanted to follow up on my application for the Marketing Coordinator role, which I sent on 3 December. I'm still very interested in the position, especially the focus on email and lifecycle campaigns.",
          "",
          "Since I applied, I've finished a campaign for a local client that raised newsletter sign-ups by 22%, and I'd be happy to share the details if useful.",
          "",
          "Thank you again for your time. Please let me know if there is anything else I can send.",
          "",
          "Best regards,",
          "Dana Okafor",
        ],
      },
      { type: "h2", text: "Template 2: after an interview" },
      {
        type: "example",
        label: "Thank-you email",
        lines: [
          "Subject: Thank you – Operations Analyst interview",
          "",
          "Hello Marcus,",
          "",
          "Thank you for speaking with me today about the Operations Analyst role. I enjoyed hearing how the team is changing its reporting process, and it made me even more interested in the position.",
          "",
          "You mentioned that late shipment data is hard to reconcile across systems. I have solved a similar problem before and can share a short write-up of the approach if that would help.",
          "",
          "Thanks again, and I look forward to hearing about next steps.",
          "",
          "Dana Okafor",
        ],
      },
      { type: "h2", text: "Template 3: a second follow-up" },
      {
        type: "example",
        label: "Second follow-up",
        lines: [
          "Subject: Re: Operations Analyst interview",
          "",
          "Hello Marcus,",
          "",
          "I hope your week is going well. I'm following up on the Operations Analyst role we discussed on 10 December. I understand hiring takes time, and I would appreciate any update on the timeline when you have one.",
          "",
          "I remain very interested and am happy to provide references or any other information that would help.",
          "",
          "Kind regards,",
          "Dana Okafor",
        ],
      },
      { type: "h2", text: "Who to write to" },
      {
        type: "p",
        text: "Write to whoever you were already in contact with. If you only have a general careers address, reply to that thread. Do not contact several people at the company at once about the same application, and do not send messages to a hiring manager's personal social media accounts. If the application went through an online portal that has a status page, check it before you email, because it may already answer your question.",
      },
      { type: "h2", text: "Keep track so nothing slips" },
      {
        type: "p",
        text: "If you are applying to many roles, it is easy to lose track of who you contacted and when. A simple spreadsheet with the company, role, date applied, contact name and date of last follow-up is enough. Whatever method you use, write the next follow-up date down at the moment you send an application so that it does not depend on memory.",
      },
    ],
  },
  {
    slug: "how-to-tailor-your-resume-to-a-job-description",
    title: "How to Tailor Your Resume to a Job Description in 30 Minutes",
    description:
      "A practical process for reading a job post, matching keywords honestly and adjusting your resume for each application.",
    updated: "2026-12-01",
    readMinutes: 7,
    blocks: [
      {
        type: "p",
        text: "Sending the same resume to every job is quick, but it usually performs worse than a resume adjusted for the role. Tailoring does not mean rewriting everything or exaggerating. It means choosing what to emphasise so that the reader can see, within seconds, that your experience matches what they asked for. This guide shows a process that takes about half an hour once you have a strong base resume.",
      },
      { type: "h2", text: "Step 1: Read the job post like a checklist" },
      {
        type: "p",
        text: "Print or copy the job description and underline every requirement, tool and responsibility. Then sort them into three groups: must-haves (listed first, repeated, or marked \"required\"), nice-to-haves and background description. Most people tailor to the whole list. You will get better results by focusing on the five or six must-haves.",
      },
      { type: "h2", text: "Step 2: Map your experience to each requirement" },
      {
        type: "p",
        text: "Write the must-haves in a column. Next to each, note a real example from your work history, studies or projects that shows it. If you cannot find an example for a requirement, that is useful information. You may be a weaker fit than you thought, or the experience is there but you described it in different words. Do not claim skills you do not have: interviews quickly reveal gaps, and many companies verify details.",
      },
      { type: "h2", text: "Step 3: Reorder before you rewrite" },
      {
        type: "ul",
        items: [
          "Put your most relevant job or project first within each section, even if it is not the most recent.",
          "Move the skills that match the post to the top of your skills list.",
          "Cut or shorten items that are unrelated to this role to make space.",
          "Keep the resume to one page for fewer than ten years of experience, two pages at most for more.",
        ],
      },
      { type: "h2", text: "Step 4: Use the employer's language, honestly" },
      {
        type: "p",
        text: "Many companies use applicant tracking systems that search for terms from the job description, and human readers also skim for familiar words. If the post says \"stakeholder management\" and you wrote \"worked with different departments\", consider using their phrase, as long as it accurately describes what you did. The same goes for tools: write \"PostgreSQL\" if that is what they use and what you used, rather than the generic \"databases\". Never paste a block of keywords in white text or a hidden list. It is easy to detect and can get you rejected.",
      },
      { type: "h2", text: "Step 5: Turn duties into results" },
      {
        type: "p",
        text: "Compare these two bullet points: \"Responsible for customer emails\" and \"Answered 60+ customer emails a day with a 96% satisfaction score, and wrote the macros the rest of the team now uses.\" The second shows scale, quality and initiative. For every important bullet, try to add a number, a time frame or an outcome. If you do not have exact figures, an honest estimate (\"about\", \"roughly\") is better than nothing, but do not invent precision.",
      },
      {
        type: "example",
        label: "Before and after",
        lines: [
          "Before: Worked on the company website and helped with SEO.",
          "After: Rebuilt 12 landing pages and fixed technical SEO issues, which increased organic traffic from search by 38% in six months.",
        ],
      },
      { type: "h2", text: "Step 6: Write a focused summary" },
      {
        type: "p",
        text: "A two-line summary at the top can do a lot if it is specific. Mention the role type, your years of experience and the one or two strengths most relevant to this job. Skip generic phrases such as \"results-driven professional\". Replace the summary for each application, since it takes under a minute and changes how the rest of the page is read.",
      },
      { type: "h2", text: "Step 7: Final checks" },
      {
        type: "ul",
        items: [
          "Save as a PDF unless the employer asks for another format, and name it clearly (Your-Name-Resume.pdf).",
          "Check that dates, job titles and company names are consistent and correct.",
          "Ask someone to read it for typos. You will not see your own.",
          "Make sure your contact details and links work.",
          "Keep a copy of each version you send, along with the job post, so you can prepare for interviews.",
        ],
      },
      {
        type: "p",
        text: "Tailoring is a habit that becomes faster over time. Keep a long master resume with every achievement, then copy it and cut it down for each application. You choose from what you have already written instead of starting from a blank page.",
      },
    ],
  },
  {
    slug: "cold-email-to-a-hiring-manager",
    title: "How to Cold Email a Hiring Manager (Without Sounding Desperate)",
    description:
      "How to find the right person, what to say in a first message to a hiring manager or recruiter, and a template to adapt.",
    updated: "2026-12-01",
    readMinutes: 6,
    blocks: [
      {
        type: "p",
        text: "Many roles are filled before they are ever advertised, and many more receive hundreds of applications through public job boards. A well-written cold email to the person who will manage the role can put you in front of a human reader. It is not a trick, and it will not replace a strong application, but it can help you stand out when done respectfully.",
      },
      { type: "h2", text: "Find the right person" },
      {
        type: "p",
        text: "The best recipient is usually the manager of the team you would join, not the CEO and not a general inbox. Look at the company's team page, the job post (which sometimes names the manager) and professional networking sites to find the head of the relevant department. For smaller companies the founder may be appropriate. If you cannot find a name, a recruiter or talent partner is the next best choice. Use a company email address that is publicly listed. Do not guess at addresses repeatedly or use tools that scrape private information.",
      },
      { type: "h2", text: "Do some research first" },
      {
        type: "p",
        text: "Spend ten minutes learning something specific about the company: a recent product launch, a post the manager wrote, a problem mentioned in the job description. One genuine detail in your email shows that you are writing to this person for a reason, and it separates your message from mass mailings. Avoid flattery that could apply to any company, such as \"I love your innovative culture\".",
      },
      { type: "h2", text: "Structure of a good cold email" },
      {
        type: "ol",
        items: [
          "A subject line that states who you are and what you want, such as \"Frontend developer interested in your platform team\".",
          "One sentence on why you are writing to them specifically.",
          "Two or three sentences about the relevant thing you have done, with a result.",
          "A small, specific request: a short conversation, or a question about whether they are hiring for the role.",
          "A polite close that makes saying no easy.",
        ],
      },
      { type: "h2", text: "Template" },
      {
        type: "example",
        label: "Cold email to a hiring manager",
        lines: [
          "Subject: Backend developer interested in your payments team",
          "",
          "Hello Aisha,",
          "",
          "I read your post on how the payments team moved to event-driven processing, and the point about handling duplicate webhooks matched a problem I solved last year.",
          "",
          "I'm a backend developer with four years of experience in Go and PostgreSQL. At my current company I redesigned our webhook retry system, which cut failed payment notifications by 80%. I noticed you're growing the team and wanted to ask whether you are hiring backend engineers in the next few months.",
          "",
          "My resume is attached. If you have 15 minutes for a call, I'd value your advice, and if now isn't the right time, I understand completely.",
          "",
          "Thank you,",
          "Marcus Webb",
          "marcus@example.com | github.com/marcuswebb",
        ],
      },
      { type: "h2", text: "Do and don't" },
      {
        type: "ul",
        items: [
          "Do keep it under 150 words. A cold reader has no obligation to read more.",
          "Do attach your resume as a PDF, or link to a portfolio, but not both unless asked.",
          "Do wait about a week before sending one polite follow-up.",
          "Don't ask for a job in the first sentence, or beg.",
          "Don't send the same message to many people at one company at once.",
          "Don't be discouraged by silence. Many cold emails go unanswered because of timing, not quality.",
        ],
      },
      { type: "h2", text: "What if they reply with \"not now\"?" },
      {
        type: "p",
        text: "Thank them, and ask whether you may stay in touch. Then do it lightly: a note when you finish something relevant, or when you see a new opening. A hiring manager who has seen two or three helpful, brief messages from you over a few months is much more likely to remember your name when a position opens.",
      },
    ],
  },
  {
    slug: "common-job-application-email-mistakes",
    title: "12 Common Job Application Email Mistakes and How to Avoid Them",
    description:
      "The most frequent mistakes in job application emails, from wrong names to missing attachments, and how to fix each one.",
    updated: "2026-12-01",
    readMinutes: 6,
    blocks: [
      {
        type: "p",
        text: "Hiring managers often say they overlook strong candidates because of avoidable errors in the application. A typo, a missing attachment or the wrong company name does not prove that someone is a poor employee, but it gives the reader an easy reason to move on when they have fifty other emails waiting. These are the twelve mistakes seen most often, with a simple fix for each.",
      },
      { type: "h2", text: "1. Forgetting the attachment" },
      {
        type: "p",
        text: "You write \"my resume is attached\" and then forget to attach it. Attach the file before you write the email body, or use a mail client that warns you when you mention an attachment and have not added one.",
      },
      { type: "h2", text: "2. Using the wrong company or person's name" },
      {
        type: "p",
        text: "Reusing a draft is efficient until you send \"I am excited to join Northwind\" to Contoso. Search your email for names from the previous application before you hit send.",
      },
      { type: "h2", text: "3. A vague or missing subject line" },
      {
        type: "p",
        text: "\"Resume\" or an empty subject is easily lost. Use the role title and your name, as described in our guide to subject lines.",
      },
      { type: "h2", text: "4. Writing too much" },
      {
        type: "p",
        text: "Long paragraphs about your life story are rarely read. Keep the body between 120 and 200 words and let the resume carry the detail.",
      },
      { type: "h2", text: "5. Making it all about you" },
      {
        type: "p",
        text: "\"I want a role where I can grow\" tells the employer what you want but not what they will gain. Reframe each sentence around what you can do for them: the problem you can solve, the skill you will bring.",
      },
      { type: "h2", text: "6. Generic, copy-pasted wording" },
      {
        type: "p",
        text: "Phrases that appear in thousands of applications (\"hard-working team player\") do not differentiate you. Include one detail from the job post or the company that proves you read it.",
      },
      { type: "h2", text: "7. Typos and grammar errors" },
      {
        type: "p",
        text: "Read the email aloud, run a spell checker and, if possible, ask a friend to check it. Pay attention to names, which spell checkers do not catch.",
      },
      { type: "h2", text: "8. An unprofessional email address" },
      {
        type: "p",
        text: "Use an address based on your real name, such as firstname.lastname. Make sure your sender name shows your full name rather than only initials or a nickname.",
      },
      { type: "h2", text: "9. Unusual file formats or names" },
      {
        type: "p",
        text: "Send a PDF unless told otherwise, and name it \"Firstname-Lastname-Resume.pdf\" instead of \"resume_final_v7_NEW.docx\". Keep the file small, ideally under 2 MB, so it is not blocked by attachment limits.",
      },
      { type: "h2", text: "10. Ignoring the instructions in the post" },
      {
        type: "p",
        text: "If the post asks you to include a portfolio link, a salary expectation or a specific subject line, do exactly that. Some employers use these instructions to test attention to detail.",
      },
      { type: "h2", text: "11. Exaggerating or lying" },
      {
        type: "p",
        text: "Claims that cannot be defended in an interview, or that fail a background check, can end an application at any stage, even after an offer. Describe what you actually did, and let genuine results speak for you.",
      },
      { type: "h2", text: "12. Never following up" },
      {
        type: "p",
        text: "A single polite follow-up about a week later is normal and often welcome. Write down the date when you apply, and see our guide on following up for templates.",
      },
      { type: "h2", text: "A quick pre-send checklist" },
      {
        type: "ul",
        items: [
          "Right person, right company, right role title.",
          "Clear subject line with role and your name.",
          "Under 200 words, with one concrete achievement that matches the job.",
          "Resume attached as a PDF with a sensible file name.",
          "Contact details at the bottom, and a link only if it adds value.",
          "Read aloud once, then send.",
        ],
      },
      {
        type: "p",
        text: "None of these fixes is difficult. They simply require a little care at the end of the process, when it is tempting to rush. A calm, accurate, specific email consistently beats a clever one.",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
