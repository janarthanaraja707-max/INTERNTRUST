
const API_BASE_URL = import.meta.env.VITE_API_URL || "https://interntrust.onrender.com";

// Registration data type
export interface RegisterData {
  full_name: string;
  email: string;
  password: string;
  role: "student" | "company";
}

// Login data type
export interface LoginData {
  email: string;
  password: string;
}

// Company data type
export interface CompanyData {
  id: number;
  user_id: number;
  company_name: string;
  description: string | null;
  website: string | null;
  location: string | null;
  is_verified: boolean;
  verification_status: "pending" | "verified" | "rejected";
}

// Internship data type
export interface InternshipData {
  id: number;
  company_id: number;
  title: string;
  description: string;
  location: string | null;
  internship_type: string;
  stipend: string | null;
  duration: string | null;
  status: "pending_verification" | "verified" | "rejected";
  created_at: string;
}

// Register API
export async function registerUser(data: RegisterData) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || "Registration failed");
  }

  return result;
}

// Login API
export async function loginUser(data: LoginData) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || "Login failed");
  }

  return result;
}

// Admin authentication headers
function getAdminHeaders() {
  const token = localStorage.getItem("access_token");

  if (!token) {
    throw new Error("Please login as admin.");
  }

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

// GET PENDING COMPANIES
export async function getPendingCompanies(): Promise<CompanyData[]> {
  const response = await fetch(
    `${API_BASE_URL}/admin/companies/pending`,
    {
      method: "GET",
      headers: getAdminHeaders(),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || "Failed to fetch companies");
  }

  return result;
}

// APPROVE COMPANY
export async function approveCompany(
  companyId: number
): Promise<CompanyData> {
  const response = await fetch(
    `${API_BASE_URL}/admin/companies/${companyId}/approve`,
    {
      method: "PATCH",
      headers: getAdminHeaders(),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || "Company approval failed");
  }

  return result;
}

// REJECT COMPANY
export async function rejectCompany(
  companyId: number
): Promise<CompanyData> {
  const response = await fetch(
    `${API_BASE_URL}/admin/companies/${companyId}/reject`,
    {
      method: "PATCH",
      headers: getAdminHeaders(),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || "Company rejection failed");
  }

  return result;
}

// GET PENDING INTERNSHIPS
export async function getPendingInternships(): Promise<InternshipData[]> {
  const response = await fetch(
    `${API_BASE_URL}/admin/internships/pending`,
    {
      method: "GET",
      headers: getAdminHeaders(),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || "Failed to fetch internships");
  }

  return result;
}

// APPROVE INTERNSHIP
export async function approveInternship(
  internshipId: number
): Promise<InternshipData> {
  const response = await fetch(
    `${API_BASE_URL}/admin/internships/${internshipId}/approve`,
    {
      method: "PATCH",
      headers: getAdminHeaders(),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || "Internship approval failed");
  }

  return result;
}

// REJECT INTERNSHIP
export async function rejectInternship(
  internshipId: number
): Promise<InternshipData> {
  const response = await fetch(
    `${API_BASE_URL}/admin/internships/${internshipId}/reject`,
    {
      method: "PATCH",
      headers: getAdminHeaders(),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || "Internship rejection failed");
  }

  return result;
}
