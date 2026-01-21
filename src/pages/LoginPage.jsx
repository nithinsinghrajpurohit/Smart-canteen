import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { UtensilsCrossed, User, Mail } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

const BACKEND_URL =
  process.env.REACT_APP_BACKEND_URL || "http://127.0.0.1:8000";


if (!BACKEND_URL) {
  console.log("ENV:", process.env);
console.log("BACKEND:", process.env.REACT_APP_BACKEND_URL);

}

const API = `${BACKEND_URL}/api`;



const LoginPage = ({ onLogin }) => {
  const navigate = useNavigate();
  const [studentRollNumber, setStudentRollNumber] = useState("");
  const [facultyEmail, setFacultyEmail] = useState("");
  const [facultyPassword, setFacultyPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleStudentLogin = async (e) => {
    e.preventDefault();
    if (!studentRollNumber.trim()) {
      toast.error("Please enter your roll number");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API}/auth/login-student`, {
        roll_number: studentRollNumber,
      });
      onLogin(response.data);
      toast.success("Login successful!");
      navigate("/menu");
    } catch (error) {
      toast.error(error.response?.data?.detail || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleFacultyLogin = async (e) => {
    e.preventDefault();
    if (!facultyEmail.trim() || !facultyPassword.trim()) {
      toast.error("Please enter email and password");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API}/auth/login-faculty`, {
        email: facultyEmail,
        password: facultyPassword,
      });
      onLogin(response.data);
      toast.success("Login successful!");
      navigate("/menu");
    } catch (error) {
      toast.error(error.response?.data?.detail || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-[#FF6B35] to-[#88C140] p-4 rounded-2xl">
              <UtensilsCrossed className="text-white" size={36} />
            </div>
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold tracking-tight mb-2"
            style={{ fontFamily: 'Outfit, sans-serif' }}
            data-testid="login-title"
          >
            Welcome Back
          </h1>
          <p
            className="text-base md:text-lg text-[#666666]"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
            data-testid="login-subtitle"
          >
            Login to order delicious meals
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-lg border border-[#E5E5E5]/50 p-8">
          <Tabs defaultValue="student" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 bg-[#F2F2F2] rounded-2xl p-1" data-testid="login-tabs">
              <TabsTrigger
                value="student"
                className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm"
                style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}
                data-testid="student-tab"
              >
                <User className="mr-2" size={18} />
                Student
              </TabsTrigger>
              <TabsTrigger
                value="faculty"
                className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm"
                style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}
                data-testid="faculty-tab"
              >
                <Mail className="mr-2" size={18} />
                Faculty
              </TabsTrigger>
            </TabsList>

            {/* Student Login */}
            <TabsContent value="student">
              <form onSubmit={handleStudentLogin} className="space-y-6">
                <div className="space-y-2">
                  <label
                    htmlFor="roll-number"
                    className="text-sm font-medium"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Roll Number
                  </label>
                  <Input
                    id="roll-number"
                    data-testid="student-roll-number-input"
                    type="text"
                    placeholder="Enter your roll number"
                    value={studentRollNumber}
                    onChange={(e) => setStudentRollNumber(e.target.value)}
                    className="rounded-xl border-2 border-[#F2F2F2] bg-[#F2F2F2]/30 focus:border-[#FF6B35] focus:bg-white h-12 px-4"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  />
                  <p className="text-xs text-[#666666] mt-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    Your password is: pass[your roll number]
                  </p>
                </div>
                <Button
                  data-testid="student-login-btn"
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#FF6B35] text-white hover:bg-[#FF6B35]/90 rounded-full py-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95"
                  style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}
                >
                  {loading ? "Logging in..." : "Login as Student"}
                </Button>
              </form>
            </TabsContent>

            {/* Faculty Login */}
            <TabsContent value="faculty">
              <form onSubmit={handleFacultyLogin} className="space-y-6">
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    data-testid="faculty-email-input"
                    type="email"
                    placeholder="faculty@college.edu"
                    value={facultyEmail}
                    onChange={(e) => setFacultyEmail(e.target.value)}
                    className="rounded-xl border-2 border-[#F2F2F2] bg-[#F2F2F2]/30 focus:border-[#FF6B35] focus:bg-white h-12 px-4"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Password
                  </label>
                  <Input
                    id="password"
                    data-testid="faculty-password-input"
                    type="password"
                    placeholder="Enter your password"
                    value={facultyPassword}
                    onChange={(e) => setFacultyPassword(e.target.value)}
                    className="rounded-xl border-2 border-[#F2F2F2] bg-[#F2F2F2]/30 focus:border-[#FF6B35] focus:bg-white h-12 px-4"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  />
                  <p className="text-xs text-[#666666] mt-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    Demo: faculty@college.edu / faculty123
                  </p>
                </div>
                <Button
                  data-testid="faculty-login-btn"
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#FF6B35] text-white hover:bg-[#FF6B35]/90 rounded-full py-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95"
                  style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}
                >
                  {loading ? "Logging in..." : "Login as Faculty"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Button
            data-testid="back-to-home-btn"
            onClick={() => navigate("/")}
            variant="ghost"
            className="text-[#666666] hover:text-[#FF6B35]"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;