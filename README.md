Expense Reimbursement System
Smart Automated Multi-Level Expense Approval Platform

Developed by Team TTL
👨‍💻 Ansh | Meet | Vansh | Prince

🚀 Project Overview

Companies often struggle with manual expense reimbursement processes that are time-consuming, error-prone, and lack transparency.

Our solution provides a smart, automated expense management system with multi-level approval workflows, conditional approval rules, OCR-based receipt scanning, and currency conversion support, all wrapped in a modern, animated UI designed for efficiency and clarity.

This project was developed for the Odoo Hackathon, focusing on delivering a visually stunning, fully interactive, and intelligent demo-ready system.

🧠 Problem Statement

Manual reimbursement systems lead to:

Delays in approvals

Errors in calculations

Lack of transparency in the approval process

Rigid workflow handling

💡 Our Solution

A centralized expense management platform that allows:

Dynamic approval flows based on thresholds or roles

Multi-level and conditional approvals

Seamless employee, manager, and admin roles

OCR integration for automatic expense data extraction

Real-time currency conversion for global usage

🌐 Core Features
🧾 Expense Management

Employees can submit expenses with details like amount, currency, category, description, and date

View expense history (Approved, Rejected, Pending)

Upload receipts → Auto-filled using OCR

🧑‍💼 Approval Workflow

Multi-step approvals (Manager → Finance → Director)

Sequential and conditional rules (e.g., 60% approval or CFO approval = auto-approved)

Real-time progress and status visualization

🧑‍💻 Admin Controls

Create and manage users (Employees, Managers)

Assign roles and define reporting relationships

Configure approval thresholds and conditional rules

Full visibility across all company expenses

🌍 Currency & Localization

Auto-detect company currency via Rest Countries API

Currency conversion handled using Exchange Rate API

🪄 Additional Features

🎥 Beautiful animated UI with smooth transitions and micro-interactions

📊 Interactive dashboards for Employees, Managers, and Admins

🔔 Real-time toast notifications on submission, approval, or rejection

🌓 Light/Dark theme toggle

📱 Fully responsive design (Desktop + Tablet)

🏗️ Tech Stack
Layer	Technology
Frontend	React + Tailwind + Framer Motion
Backend (Optional)	Node.js / Python Flask
Database	SQL (MySQL / PostgreSQL) – No Supabase used
APIs	Rest Countries API, Exchange Rate API
OCR	Tesseract.js (simulated in demo)
UI/UX Engine	Generated & enhanced using Lovable
🧩 System Roles & Permissions
Role	Permissions
Admin	Create company, manage users, set approval rules, view all expenses, override approvals
Manager	Approve/reject expenses, view team expenses, escalate requests
Employee	Submit expenses, view own history, track approval status
🧭 Workflow
graph TD
A[Employee Submits Expense] --> B[Manager Approval]
B --> C[Finance Approval]
C --> D[Director Approval]
D --> E[Final Decision]
E --> F[Employee Notified]


Supports both Sequential and Conditional (Percentage or Specific Approver) approval paths.

🎬 Demo Flow

Employee signs up and submits an expense with a receipt.

OCR auto-fills data and expense moves to Manager Approval.

Manager approves/rejects → expense progresses to next approver.

Conditional rules applied automatically (e.g., 60% or CFO approval).

Admin manages all users, rules, and company-level insights.

⚙️ Installation & Setup
# Clone this repository
git clone https://github.com/<your-username>/<your-repo>.git

# Navigate to the folder
cd expense-reimbursement-system

# Install dependencies
npm install

# Run the development server
npm run dev


💾 Note: The project uses SQL (MySQL/PostgreSQL) as database. No Supabase or mock DBs are used.

🧑‍🚀 Future Enhancements

AI-based expense category prediction

Integration with ERP (like Odoo)

Audit trail and analytics reports

Mobile app integration

🏅 Team TTL
Name	Role
Ansh	Backend & Workflow Logic
Meet	UI/UX Design & Animations
Vansh	Full-Stack Integration & Architecture
Prince	API Integration & Data Management
📽️ Hackathon Focus

🎯 Aims to demonstrate:

Smooth UI/UX flow with realistic mock data

Functioning multi-level approval

OCR and currency integration

Real-time transitions and animations

🧾 License

This project is developed for Odoo Hackathon 2025.
© 2025 Team TTL. All rights reserved.
