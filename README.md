# Patient Admission Management App

A web app for hospital staff to manage admitted patients: add, view, filter, search, edit, delete and discharge.

## Live Links
- **Live app:** https://patient-admission-app-ten.vercel.app/
- **Backend API:** https://patient-admission-app-melw.onrender.com/api/meta
- **GitHub:** https://github.com/Pratham160502/patient-admission-app

> The backend runs on Render's free tier, which sleeps after inactivity. The first request after a idle period can take 30–60 seconds to respond.

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React (Vite), Tailwind CSS |
| Backend | Java 17, Spring Boot 4 (Spring Web, Validation, Spring Data MongoDB) |
| Database | MongoDB Atlas (data persists across restarts) |
| Hosting | Vercel (frontend), Render with Docker (backend) |

## Features
- Add, edit and delete patients (delete asks for confirmation)
- List all patients, newest admission first
- Filter by Ward, Department and Doctor
- Search patients by name (case-insensitive, partial match)
- Mark a patient as Discharged
- Responsive layout: cards on mobile, table on tablet and desktop

## Validation (frontend and backend)
| Field | Rule |
|---|---|
| Name | Required, letters only |
| Age | Required, number between 0 and 120 |
| Gender, Ward, Department, Doctor | Required, must be from the allowed list |
| Admission Date | Required, cannot be a future date |

The backend rejects invalid data with HTTP 400 and a JSON body such as:
```json
{ "message": "Validation failed", "errors": { "age": "Age must be between 0 and 120" } }
```

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/meta` | Dropdown options (genders, wards, departments, doctors) |
| GET | `/api/patients?ward=&department=&doctor=&search=` | List patients with optional filters |
| POST | `/api/patients` | Add a patient |
| PUT | `/api/patients/{id}` | Edit a patient |
| DELETE | `/api/patients/{id}` | Delete a patient |
| PATCH | `/api/patients/{id}/discharge` | Mark a patient as discharged |

## Run Locally

### Prerequisites
- JDK 17, Node.js 18+, and a MongoDB database (a free MongoDB Atlas cluster works)

### Backend
```bash
cd backend
export MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>.mongodb.net/patientdb"
./mvnw spring-boot:run
```
On Windows PowerShell use `$env:MONGODB_URI="..."` and `.\mvnw.cmd spring-boot:run`.
The API runs on http://localhost:8080.

Optional environment variables:
- `FRONTEND_URL`: allowed CORS origin (default `http://localhost:5173`)
- `PORT`: server port (default `8080`)

### Frontend
```bash
cd frontend
cp .env.example .env     # sets VITE_API_URL=http://localhost:8080
npm install
npm run dev
```
The app runs on http://localhost:5173.

## Screenshots
| Desktop | Mobile |
|---|---|
| ![Desktop list](docs/screenshots/desktop-list.png) | ![Mobile view](docs/screenshots/mobile.png) |

| Add patient form | Delete confirmation |
|---|---|
| ![Add form](docs/screenshots/add-form.png) | ![Delete confirmation](docs/screenshots/delete-confirm.png) |

## Project Structure
```
backend/    Spring Boot API (controller, service, repository, dto, exception, config)
frontend/   React app (components, api client, validation)
```

## Notes
- No secrets are stored in the repo; the database URI is read from environment variables.