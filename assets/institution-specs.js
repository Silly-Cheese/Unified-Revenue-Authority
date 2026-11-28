export const moduleSpecs = {
  "assignment": {
    "title": "Central work queue",
    "icon": "clipboard",
    "accent": "slate",
    "kicker": "Work allocation",
    "titleLabel": "Task title",
    "bodyLabel": "Instructions",
    "dueLabel": "Deadline",
    "submit": "Create assignment",
    "register": "Work register",
    "layout": "queue",
    "fields": [
      [
        "category",
        "Task category",
        "select",
        [
          "Tax processing",
          "Treasury",
          "Compliance",
          "Administration",
          "Other"
        ]
      ],
      [
        "reference",
        "Related case reference",
        "text"
      ]
    ]
  },
  "directive": {
    "title": "Commissioner's office",
    "icon": "crown",
    "accent": "gold",
    "kicker": "Executive authority",
    "titleLabel": "Directive title",
    "bodyLabel": "Directive text",
    "dueLabel": "Effective date",
    "submit": "Submit directive",
    "register": "Executive orders",
    "layout": "formal",
    "fields": [
      [
        "category",
        "Directive category",
        "select",
        [
          "Executive order",
          "Administrative instruction",
          "Delegation",
          "Policy directive"
        ]
      ],
      [
        "audience",
        "Responsible office",
        "text"
      ]
    ]
  },
  "advocacy": {
    "title": "Taxpayer advocate",
    "icon": "heart",
    "accent": "teal",
    "kicker": "Taxpayer assistance",
    "titleLabel": "Concern title",
    "bodyLabel": "Concern narrative",
    "dueLabel": "Requested response date",
    "submit": "Submit concern",
    "register": "Service requests",
    "layout": "service",
    "fields": [
      [
        "category",
        "Concern category",
        "select",
        [
          "Financial hardship",
          "Service complaint",
          "Account discrepancy",
          "Other"
        ]
      ],
      [
        "hardship",
        "Hardship level",
        "select",
        [
          "Routine",
          "Significant",
          "Critical"
        ]
      ],
      [
        "resolution",
        "Desired resolution",
        "text"
      ]
    ]
  },
  "oversight": {
    "title": "Inspector General",
    "icon": "shield-alert",
    "accent": "red",
    "kicker": "Internal integrity",
    "titleLabel": "Review title",
    "bodyLabel": "Confidential summary",
    "dueLabel": "Review target date",
    "submit": "Open oversight review",
    "register": "Restricted reviews",
    "layout": "formal",
    "fields": [
      [
        "category",
        "Allegation type",
        "select",
        [
          "Procedural irregularity",
          "Misconduct",
          "Conflict of interest",
          "Other"
        ]
      ],
      [
        "unit",
        "Officer or unit (fictional)",
        "text"
      ],
      [
        "severity",
        "Severity",
        "select",
        [
          "Low",
          "Moderate",
          "High",
          "Critical"
        ]
      ]
    ]
  },
  "hearing": {
    "title": "Administrative hearings",
    "icon": "scale",
    "accent": "purple",
    "kicker": "Administrative justice",
    "titleLabel": "Matter title",
    "bodyLabel": "Issue summary",
    "dueLabel": "Proposed hearing date",
    "submit": "Submit hearing request",
    "register": "Hearing docket",
    "layout": "docket",
    "fields": [
      [
        "category",
        "Hearing type",
        "select",
        [
          "Assessment dispute",
          "Appeal",
          "Licensing dispute",
          "Other"
        ]
      ],
      [
        "parties",
        "Fictional parties",
        "text"
      ],
      [
        "reference",
        "Related case reference",
        "text"
      ]
    ]
  },
  "personnel": {
    "title": "Personnel actions",
    "icon": "users",
    "accent": "blue",
    "kicker": "Workforce administration",
    "titleLabel": "Action title",
    "bodyLabel": "Justification",
    "dueLabel": "Effective date",
    "submit": "Submit personnel action",
    "register": "Personnel register",
    "layout": "service",
    "fields": [
      [
        "employee",
        "Employee name or reference",
        "text"
      ],
      [
        "category",
        "Action type",
        "select",
        [
          "Appointment",
          "Promotion",
          "Transfer",
          "Reassignment",
          "Removal"
        ]
      ],
      [
        "position",
        "Proposed position",
        "text"
      ]
    ]
  },
  "regulation": {
    "title": "Policy and regulations",
    "icon": "scroll",
    "accent": "gold",
    "kicker": "Regulatory affairs",
    "titleLabel": "Policy title",
    "bodyLabel": "Full policy text",
    "dueLabel": "Effective date",
    "submit": "Submit proposed regulation",
    "register": "Regulatory library",
    "layout": "formal",
    "fields": [
      [
        "category",
        "Policy category",
        "select",
        [
          "Tax",
          "Treasury",
          "Personnel",
          "Records",
          "Compliance"
        ]
      ],
      [
        "section",
        "Section or citation",
        "text"
      ],
      [
        "summary",
        "Policy summary",
        "text"
      ]
    ]
  },
  "memorandum": {
    "title": "Internal communications",
    "icon": "megaphone",
    "accent": "blue",
    "kicker": "Agency communications",
    "titleLabel": "Subject",
    "bodyLabel": "Message",
    "dueLabel": "Requested publication date",
    "submit": "Submit memorandum",
    "register": "Communications desk",
    "layout": "service",
    "fields": [
      [
        "audience",
        "Intended staff audience",
        "text"
      ],
      [
        "category",
        "Message type",
        "select",
        [
          "Announcement",
          "Operational memo",
          "Reminder",
          "Briefing"
        ]
      ],
      [
        "expires",
        "Proposed expiration date",
        "date"
      ]
    ]
  },
  "record": {
    "title": "Records management",
    "icon": "archive",
    "accent": "slate",
    "kicker": "Institutional archives",
    "titleLabel": "Record title",
    "bodyLabel": "Record summary",
    "dueLabel": "Review date",
    "submit": "Register record",
    "register": "Records archive",
    "layout": "docket",
    "fields": [
      [
        "category",
        "Classification",
        "select",
        [
          "Correspondence",
          "Administrative",
          "Financial",
          "General"
        ]
      ],
      [
        "retention",
        "Retention category",
        "select",
        [
          "Temporary",
          "Routine",
          "Permanent"
        ]
      ],
      [
        "department",
        "Responsible department",
        "text"
      ]
    ]
  },
  "form-template": {
    "title": "Form templates",
    "icon": "file-plus",
    "accent": "purple",
    "kicker": "Document specifications",
    "titleLabel": "Template title",
    "bodyLabel": "Instructions and field specification",
    "dueLabel": "Review date",
    "submit": "Submit specification",
    "register": "Template specifications",
    "layout": "service",
    "fields": [
      [
        "code",
        "Form code",
        "text"
      ],
      [
        "category",
        "Form category",
        "select",
        [
          "Taxpayer",
          "Personnel",
          "Finance",
          "Administrative"
        ]
      ]
    ]
  },
  "budget-request": {
    "title": "Budget requests",
    "icon": "wallet",
    "accent": "teal",
    "kicker": "Fiscal planning",
    "titleLabel": "Request title",
    "bodyLabel": "Budget justification",
    "dueLabel": "Requested decision date",
    "submit": "Submit budget request",
    "register": "Appropriation requests",
    "layout": "finance",
    "fields": [
      [
        "department",
        "Department",
        "text"
      ],
      [
        "year",
        "Fiscal year",
        "year"
      ],
      [
        "category",
        "Funding category",
        "select",
        [
          "Operations",
          "Personnel",
          "Capital",
          "Reserve"
        ]
      ]
    ]
  },
  "expenditure-request": {
    "title": "Expenditure requests",
    "icon": "receipt",
    "accent": "gold",
    "kicker": "Spending oversight",
    "titleLabel": "Expense title",
    "bodyLabel": "Supporting justification",
    "dueLabel": "Requested payment date",
    "submit": "Submit expenditure request",
    "register": "Expense approvals",
    "layout": "finance",
    "fields": [
      [
        "fund",
        "Proposed fund",
        "text"
      ],
      [
        "vendor",
        "Fictional vendor or payee",
        "text"
      ],
      [
        "category",
        "Expense category",
        "select",
        [
          "Supplies",
          "Services",
          "Equipment",
          "Other"
        ]
      ]
    ]
  },
  "business-license": {
    "title": "Business licensing",
    "icon": "building",
    "accent": "blue",
    "kicker": "Business services",
    "titleLabel": "Business name",
    "bodyLabel": "Business activity and supporting narrative",
    "dueLabel": "Requested start date",
    "submit": "Submit license application",
    "register": "License applications",
    "layout": "docket",
    "fields": [
      [
        "owner",
        "Fictional owner",
        "text"
      ],
      [
        "category",
        "License class",
        "select",
        [
          "Retail",
          "Services",
          "Manufacturing",
          "Other"
        ]
      ],
      [
        "region",
        "Region",
        "select",
        [
          "Capital District",
          "Northern Region",
          "Southern Region",
          "Eastern Region",
          "Western Region"
        ]
      ]
    ]
  },
  "simulation-request": {
    "title": "Simulation requests",
    "icon": "orbit",
    "accent": "purple",
    "kicker": "Scenario laboratory",
    "titleLabel": "Scenario title",
    "bodyLabel": "Scenario objective",
    "dueLabel": "Requested run date",
    "submit": "Submit scenario request",
    "register": "Scenario register",
    "layout": "queue",
    "fields": [
      [
        "category",
        "Scenario type",
        "select",
        [
          "Audit sweep",
          "Collection cycle",
          "Appeal wave",
          "Refund review",
          "Economic event"
        ]
      ],
      [
        "year",
        "Simulated tax year",
        "year"
      ],
      [
        "workload",
        "Requested workload",
        "count"
      ]
    ]
  }
};
