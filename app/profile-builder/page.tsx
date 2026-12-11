"use client";

// @AI-DIRECTIVE: DO NOT modify the design, layout, or styling of all pages component unless the user EXPLICITLY requests a redesign or re-factor of the page UI. Keep this current version exactly as it is.

import { Sparkles, ArrowRight, FileText, Link as LinkIcon, CheckCircle2, Upload, Loader2, Bot, Briefcase, MapPin, Plus, Trash2, Mail, Phone, Linkedin, Github, GraduationCap, Globe, MessageSquare, Edit2, Video, Search, Target, Award, Play, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useRef, useEffect } from "react";

interface ExtractedProfile {
  fullName?: string;
  headline?: string;
  summary: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  skills: string[];
  experienceHighlights: string[];
  education?: string[];
  licensesAndCertifications?: string[];
  projects?: string[];
  languages?: string[];
  feedback: {
    general: string;
    technicalSkillsToAdd: string[];
    softSkillsToAdd: string[];
    marketBenchmark: string;
  };
}

const steps = [
  { id: 1, label: "Import" },
  { id: 2, label: "Review" },
  { id: 3, label: "Next Career" }
];

const popularRoles = [
  "Digital Marketing Manager", "UX Designer", "Data Analyst",
  "Product Manager", "Full-Stack Developer", "HR Manager"
];

export default function ProfileBuilder() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  // Step 1 State
  const [importMethod, setImportMethod] = useState<"upload" | "linkedin" | "tell">("upload");
  const [inputUrl, setInputUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [tellAiText, setTellAiText] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [processingStage, setProcessingStage] = useState(0);

  // Step 2 State
  const [profileData, setProfileData] = useState<ExtractedProfile | null>(null);
  const [isEditingSummary, setIsEditingSummary] = useState(false);
  const [summaryText, setSummaryText] = useState("");
  
  const [preferences, setPreferences] = useState({
    jobTitles: [] as string[],
    locationTypes: [] as string[],
    locations: [] as string[],
    employmentTypes: [] as string[],
    startDate: ""
  });
  const [jobTitleInput, setJobTitleInput] = useState("");
  const [locationInput, setLocationInput] = useState("");

  // Step 3 State
  const [targetRoles, setTargetRoles] = useState<string[]>([]);
  const [targetRoleInput, setTargetRoleInput] = useState("");
  const [filteredRoles, setFilteredRoles] = useState<string[]>([]);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [roleAnalysis, setRoleAnalysis] = useState<{
    fitSummary: string;
    keyStrengths: string;
    potentialGaps: string;
    matchPercentage: number;
    missingSkills: string[];
  } | null>(null);
  const [isAnalyzingRole, setIsAnalyzingRole] = useState(false);

  const roleCategories: Record<string, string[]> = {
    "Marketing": ["Digital Marketing Manager", "SEO Specialist", "Content Writer", "Social Media Manager", "Marketing Coordinator"],
    "Design": ["UX Designer", "UI Designer", "Graphic Designer", "Product Designer", "Art Director"],
    "Data": ["Data Analyst", "Data Scientist", "Business Analyst", "Data Engineer", "Financial Analyst"],
    "Engineering": ["Software Engineer", "Frontend Developer", "Backend Developer", "Full-Stack Developer", "DevOps Engineer"],
    "Product": ["Product Manager", "Product Owner", "Scrum Master", "Technical Product Manager"],
    "Sales & HR": ["Sales Representative", "Customer Success Manager", "HR Manager", "Recruiter", "Account Executive"]
  };

  const allRoles = Object.values(roleCategories).flat();
  const [popularRoles, setPopularRoles] = useState(roleCategories["Marketing"].slice(0, 6));

  const [aiGuidance, setAiGuidance] = useState("Hi! I'm your AI Career Adviser. How would you like to start building your Profile?");

  useEffect(() => {
    switch (currentStep) {
      case 1:
        setAiGuidance("Hi! I'm your AI Career Adviser. How would you like to start building your Profile?");
        break;
      case 2:
        setAiGuidance("Great! I've extracted your details. Please review your Profile. Verifying your skills can boost your visibility!");
        break;
      case 3:
        setAiGuidance("Almost done! What role are you aiming for? I'll show you how close you are and what you need to learn.");
        break;
    }
  }, [currentStep]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if ((importMethod === "upload" && !file) || 
        (importMethod === "linkedin" && !inputUrl) || 
        (importMethod === "tell" && !tellAiText) || 
        isLoading) return;
        
    setIsLoading(true);
    setProcessingStage(1);
    
    const stage2Timer = setTimeout(() => setProcessingStage(2), 2000);
    const stage3Timer = setTimeout(() => setProcessingStage(3), 4000);

    try {
      const formData = new FormData();
      formData.append("importMethod", importMethod);

      if (importMethod === "upload" && file) {
        formData.append("file", file);
      } else if (importMethod === "linkedin") {
        formData.append("inputUrl", inputUrl);
      } else if (importMethod === "tell") {
        formData.append("tellAiText", tellAiText);
      }

      const response = await fetch("/api/profile-builder/analyze", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error || "Failed to analyze profile.");
      }

      setProfileData(result);
      setSummaryText(result.summary || "");
      setCurrentStep(2);
    } catch (error: unknown) {
      console.error("AI Error:", error);
      const message = error instanceof Error ? error.message : "Failed to analyze profile.";
      alert(message);
    } finally {
      clearTimeout(stage2Timer);
      clearTimeout(stage3Timer);
      setIsLoading(false);
      setProcessingStage(0);
    }
  };

  const handleRoleSelect = (role: string) => {
    if (targetRoles.length < 5 && !targetRoles.includes(role)) {
      setTargetRoles([...targetRoles, role]);
      
      // Update popular roles based on the category of the selected role
      for (const [category, roles] of Object.entries(roleCategories)) {
        if (roles.includes(role)) {
          setPopularRoles(roles.slice(0, 6));
          break;
        }
      }
      
      analyzeRoleFit(role);
    }
    setTargetRoleInput("");
    setShowAutocomplete(false);
  };

  const handleTargetRoleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTargetRoleInput(value);
    if (value.length > 0) {
      const filtered = allRoles.filter(role => role.toLowerCase().includes(value.toLowerCase()));
      setFilteredRoles(filtered);
      setShowAutocomplete(true);
    } else {
      setFilteredRoles([]);
      setShowAutocomplete(false);
    }
  };

  const handleAddTargetRole = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && targetRoleInput.trim() !== "" && targetRoles.length < 5) {
      e.preventDefault();
      const newRole = targetRoleInput.trim();
      if (!targetRoles.includes(newRole)) {
        setTargetRoles([...targetRoles, newRole]);
        
        // Update popular roles based on the category of the selected role
        for (const [category, roles] of Object.entries(roleCategories)) {
          if (roles.includes(newRole)) {
            setPopularRoles(roles.slice(0, 6));
            break;
          }
        }
        
        analyzeRoleFit(newRole);
      }
      setTargetRoleInput("");
      setShowAutocomplete(false);
    }
  };

  const analyzeRoleFit = async (role: string) => {
    setIsAnalyzingRole(true);
    try {
      const response = await fetch("/api/profile-builder/role-fit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role, profileData }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Failed to analyze role fit.");
      }

      setRoleAnalysis(data);
    } catch (error: unknown) {
      console.error("Error analyzing role fit:", error);
      const message = error instanceof Error ? error.message : "Failed to analyze role fit.";
      alert(message);
    } finally {
      setIsAnalyzingRole(false);
    }
  };

  const removeTargetRole = (roleToRemove: string) => {
    setTargetRoles(targetRoles.filter(role => role !== roleToRemove));
  };

  const handleAddJobTitle = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && jobTitleInput.trim() !== "" && preferences.jobTitles.length < 5) {
      e.preventDefault();
      setPreferences({...preferences, jobTitles: [...preferences.jobTitles, jobTitleInput.trim()]});
      setJobTitleInput("");
    }
  };

  const handleAddLocation = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && locationInput.trim() !== "") {
      e.preventDefault();
      setPreferences({...preferences, locations: [...preferences.locations, locationInput.trim()]});
      setLocationInput("");
    }
  };

  const toggleLocationType = (type: string) => {
    if (preferences.locationTypes.includes(type)) {
      setPreferences({...preferences, locationTypes: preferences.locationTypes.filter(t => t !== type)});
    } else {
      setPreferences({...preferences, locationTypes: [...preferences.locationTypes, type]});
    }
  };

  const toggleEmploymentType = (type: string) => {
    if (preferences.employmentTypes.includes(type)) {
      setPreferences({...preferences, employmentTypes: preferences.employmentTypes.filter(t => t !== type)});
    } else {
      setPreferences({...preferences, employmentTypes: [...preferences.employmentTypes, type]});
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
          <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Build Your Profile
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Let AI extract your skills and guide you to your next role in 3 simple steps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Progress Indicator */}
            <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl p-6 border border-white/20 dark:border-slate-800/50 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                  Step {currentStep} of 3 — {steps[currentStep - 1].label}
                </span>
                <span className="text-sm font-bold text-[#581c87] dark:text-purple-400">
                  {Math.round((currentStep / 3) * 100)}%
                </span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                <motion.div 
                  className="bg-[#581c87] h-2.5 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentStep / 3) * 100}%` }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {/* Step 1: Import */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-3xl p-8 border border-white/20 dark:border-slate-800/50 shadow-sm"
                >
                  <h2 className="text-2xl font-bold mb-8 text-center">How would you like to start?</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <button
                      onClick={() => setImportMethod("upload")}
                      className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${importMethod === "upload" ? "border-[#581c87] bg-[#581c87]/5 dark:bg-[#581c87]/20" : "border-slate-100 dark:border-slate-800 hover:border-[#581c87]/30"}`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${importMethod === "upload" ? "bg-[#581c87] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500"}`}>
                        <FileText className="h-6 w-6" />
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-sm">Upload Resume/CV</div>
                        <div className="text-xs text-slate-500 mt-1">(PDF, DOCX)</div>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => setImportMethod("linkedin")}
                      className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${importMethod === "linkedin" ? "border-[#581c87] bg-[#581c87]/5 dark:bg-[#581c87]/20" : "border-slate-100 dark:border-slate-800 hover:border-[#581c87]/30"}`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${importMethod === "linkedin" ? "bg-[#581c87] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500"}`}>
                        <Linkedin className="h-6 w-6" />
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-sm">LinkedIn URL</div>
                        <div className="text-xs text-slate-500 mt-1">AI scrapes public profile</div>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => setImportMethod("tell")}
                      className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${importMethod === "tell" ? "border-[#581c87] bg-[#581c87]/5 dark:bg-[#581c87]/20" : "border-slate-100 dark:border-slate-800 hover:border-[#581c87]/30"}`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${importMethod === "tell" ? "bg-[#581c87] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500"}`}>
                        <MessageSquare className="h-6 w-6" />
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-sm">Tell AI About You</div>
                        <div className="text-xs text-slate-500 mt-1">(No resume needed)</div>
                      </div>
                    </button>
                  </div>

                  <div className="min-h-[200px] flex flex-col justify-center">
                    {importMethod === "upload" && (
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className={`w-full flex flex-col items-center justify-center gap-4 p-10 rounded-2xl border-2 border-dashed transition-all group ${
                          file 
                            ? 'border-[#581c87] bg-[#581c87]/5 dark:bg-[#581c87]/10' 
                            : 'border-slate-200 dark:border-slate-700 hover:border-[#581c87]/50 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          onChange={handleFileSelect} 
                          className="hidden" 
                          accept=".pdf,.doc,.docx,.txt"
                        />
                        {file ? (
                          <>
                            <div className="w-16 h-16 rounded-full bg-[#581c87]/10 flex items-center justify-center text-[#581c87] dark:text-purple-400">
                              <FileText className="h-8 w-8" />
                            </div>
                            <div className="text-center">
                              <p className="font-bold text-lg text-slate-900 dark:text-white truncate max-w-[300px]">{file.name}</p>
                              <p className="text-sm text-slate-500 mt-1">Click to change file</p>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-[#581c87] transition-colors">
                              <Upload className="h-8 w-8" />
                            </div>
                            <div className="text-center">
                              <p className="font-bold text-lg text-slate-900 dark:text-white">Drag & drop or click to upload</p>
                              <p className="text-sm text-slate-500 mt-1">PDF, DOCX up to 5MB</p>
                            </div>
                          </>
                        )}
                      </button>
                    )}

                    {importMethod === "linkedin" && (
                      <div className="space-y-4">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Paste your LinkedIn Profile URL</label>
                        <div className="relative">
                          <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                          <input 
                            type="text" 
                            value={inputUrl}
                            onChange={(e) => setInputUrl(e.target.value)}
                            placeholder="https://linkedin.com/in/username"
                            className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-[#581c87]/20 focus:border-[#581c87] outline-none transition-all"
                          />
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                          Note: LinkedIn restricts automated access. We will try to extract public information via search, but uploading a resume often provides more complete data.
                        </p>
                      </div>
                    )}

                    {importMethod === "tell" && (
                      <div className="space-y-4">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Tell us about your experience, skills, and education</label>
                        <textarea 
                          value={tellAiText}
                          onChange={(e) => setTellAiText(e.target.value)}
                          placeholder="I am a marketing student with experience in content creation and social media management..."
                          className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-[#581c87]/20 focus:border-[#581c87] outline-none transition-all resize-none h-32"
                        />
                      </div>
                    )}
                  </div>

                  {isLoading ? (
                    <div className="mt-8 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 flex flex-col items-center justify-center gap-4">
                      <Loader2 className="h-8 w-8 animate-spin text-[#581c87]" />
                      <div className="text-center font-medium text-slate-600 dark:text-slate-300">
                        {processingStage === 1 && (importMethod === "linkedin" ? "🌐 Fetching your LinkedIn profile..." : "🧠 Reading your experience...")}
                        {processingStage === 2 && (importMethod === "linkedin" ? "🧠 Analyzing your professional background..." : "🔍 Identifying your skills...")}
                        {processingStage === 3 && "✨ Building your Profile..."}
                      </div>
                    </div>
                  ) : (
                    <button 
                      onClick={handleAnalyze}
                      disabled={(!file && importMethod === "upload") || (!inputUrl && importMethod === "linkedin") || (!tellAiText && importMethod === "tell")}
                      className="w-full mt-8 py-4 bg-[#581c87] text-white rounded-xl font-bold hover:bg-purple-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-[#581c87]/20 flex items-center justify-center gap-2 text-lg"
                    >
                      <Sparkles className="h-5 w-5" />
                      Generate Profile
                    </button>
                  )}
                </motion.div>
              )}

              {/* Step 2: Review & Enhance */}
              {currentStep === 2 && profileData && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-3xl p-8 border border-white/20 dark:border-slate-800/50 shadow-sm space-y-8"
                >
                  <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
                    <h2 className="text-2xl font-bold">YOUR PROFILE</h2>
                    <span className="text-xs font-bold bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-slate-500">(Editable)</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Name</label>
                      <input 
                        type="text" 
                        defaultValue={profileData.fullName}
                        className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-medium focus:border-[#581c87] outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Headline</label>
                      <input 
                        type="text" 
                        defaultValue={profileData.headline}
                        className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-medium focus:border-[#581c87] outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Summary</label>
                      <button 
                        onClick={() => setIsEditingSummary(!isEditingSummary)}
                        className="text-xs text-[#581c87] dark:text-purple-400 font-bold flex items-center gap-1 hover:underline"
                      >
                        <Edit2 className="h-3 w-3" /> {isEditingSummary ? "Done" : "Edit"}
                      </button>
                    </div>
                    {isEditingSummary ? (
                      <textarea 
                        value={summaryText}
                        onChange={(e) => setSummaryText(e.target.value)}
                        className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-[#581c87]/30 focus:ring-2 focus:ring-[#581c87]/20 text-slate-700 dark:text-slate-300 leading-relaxed resize-none h-32 outline-none"
                      />
                    ) : (
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
                        {summaryText}
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">YOUR SKILLS (extracted)</label>
                    <div className="flex flex-wrap gap-2">
                      {profileData.skills.map((skill, i) => (
                        <span key={i} className="px-4 py-2 rounded-full bg-[#581c87]/10 text-[#581c87] dark:text-purple-300 text-sm font-bold flex items-center gap-1.5 border border-[#581c87]/20">
                          <CheckCircle2 className="h-4 w-4" /> {skill}
                        </span>
                      ))}
                      <button className="px-4 py-2 rounded-full border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 text-sm font-bold hover:border-[#581c87] hover:text-[#581c87] transition-colors flex items-center gap-1">
                        <Plus className="h-4 w-4" /> Add more skills
                      </button>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl p-6 border border-amber-100 dark:border-amber-900/30">
                    <h3 className="font-bold text-amber-900 dark:text-amber-400 mb-2 flex items-center gap-2">
                      <Award className="h-5 w-5" /> VERIFY YOUR SKILLS
                    </h3>
                    <p className="text-sm text-amber-800/80 dark:text-amber-500/80 mb-4">Boost your profile — verify skills to stand out to employers.</p>
                    <div className="flex flex-wrap gap-3">
                      <button className="bg-white dark:bg-slate-900 px-4 py-2 rounded-xl text-sm font-bold text-amber-700 dark:text-amber-500 border border-amber-200 dark:border-amber-800/50 hover:shadow-md transition-all flex items-center gap-2">
                        Take Canva Assessment <ArrowRight className="h-3 w-3" /> <span className="text-xs bg-amber-100 dark:bg-amber-900/50 px-2 py-0.5 rounded-full">+20 XP</span>
                      </button>
                      <button className="bg-white dark:bg-slate-900 px-4 py-2 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all flex items-center gap-2">
                        <Video className="h-4 w-4" /> Record Video Pitch
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex justify-between items-center">
                        EXPERIENCE
                        <button className="text-[#581c87] hover:underline flex items-center gap-1"><Plus className="h-3 w-3"/> Add</button>
                      </label>
                      <div className="space-y-3">
                        {profileData.experienceHighlights.map((exp, i) => (
                          <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-sm flex justify-between items-start group">
                            <span>{exp}</span>
                            <button className="text-slate-400 opacity-0 group-hover:opacity-100 hover:text-[#581c87]"><Edit2 className="h-3 w-3" /></button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex justify-between items-center">
                        EDUCATION
                        <button className="text-[#581c87] hover:underline flex items-center gap-1"><Plus className="h-3 w-3"/> Add</button>
                      </label>
                      <div className="space-y-3">
                        {profileData.education?.map((edu, i) => (
                          <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-sm flex justify-between items-start group">
                            <span>{edu}</span>
                            <button className="text-slate-400 opacity-0 group-hover:opacity-100 hover:text-[#581c87]"><Edit2 className="h-3 w-3" /></button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex justify-between items-center">
                        LICENSES & CERTIFICATIONS
                        <button className="text-[#581c87] hover:underline flex items-center gap-1"><Plus className="h-3 w-3"/> Add</button>
                      </label>
                      <div className="space-y-3">
                        {profileData.licensesAndCertifications?.map((cert, i) => (
                          <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-sm flex justify-between items-start group">
                            <span>{cert}</span>
                            <button className="text-slate-400 opacity-0 group-hover:opacity-100 hover:text-[#581c87]"><Edit2 className="h-3 w-3" /></button>
                          </div>
                        ))}
                        {(!profileData.licensesAndCertifications || profileData.licensesAndCertifications.length === 0) && (
                          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-dashed border-slate-200 dark:border-slate-700 text-sm text-slate-500 italic">
                            No certifications found.
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex justify-between items-center">
                        PROJECTS
                        <button className="text-[#581c87] hover:underline flex items-center gap-1"><Plus className="h-3 w-3"/> Add</button>
                      </label>
                      <div className="space-y-3">
                        {profileData.projects?.map((proj, i) => (
                          <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-sm flex justify-between items-start group">
                            <span>{proj}</span>
                            <button className="text-slate-400 opacity-0 group-hover:opacity-100 hover:text-[#581c87]"><Edit2 className="h-3 w-3" /></button>
                          </div>
                        ))}
                        {(!profileData.projects || profileData.projects.length === 0) && (
                          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-dashed border-slate-200 dark:border-slate-700 text-sm text-slate-500 italic">
                            No projects found.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">LANGUAGES</label>
                    <div className="flex flex-wrap gap-2">
                      {profileData.languages?.map((lang, i) => (
                        <span key={i} className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium border border-slate-200 dark:border-slate-700">
                          {lang}
                        </span>
                      ))}
                      <button className="px-3 py-1.5 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 text-sm font-medium hover:border-[#581c87] hover:text-[#581c87] transition-colors flex items-center gap-1">
                        <Plus className="h-3 w-3" /> Add Language
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                    <h3 className="text-lg font-bold">PREFERENCES</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Job Titles (Max 5)</label>
                        <div className="flex flex-wrap gap-2 mb-2">
                          {preferences.jobTitles.map((title, i) => (
                            <span key={i} className="px-3 py-1 bg-[#581c87]/10 text-[#581c87] dark:text-purple-300 rounded-full text-sm flex items-center gap-1">
                              {title}
                              <button onClick={() => setPreferences({...preferences, jobTitles: preferences.jobTitles.filter((_, idx) => idx !== i)})} className="hover:text-red-500"><Trash2 className="h-3 w-3" /></button>
                            </span>
                          ))}
                        </div>
                        {preferences.jobTitles.length < 5 && (
                          <input 
                            type="text" 
                            value={jobTitleInput}
                            onChange={(e) => setJobTitleInput(e.target.value)}
                            onKeyDown={handleAddJobTitle}
                            placeholder="Type and press Enter"
                            className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm focus:border-[#581c87] outline-none"
                          />
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Location Types</label>
                        <div className="flex flex-wrap gap-2">
                          {["Onsite", "Remote", "Hybrid"].map(type => (
                            <button 
                              key={type}
                              onClick={() => toggleLocationType(type)}
                              className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${preferences.locationTypes.includes(type) ? "bg-[#581c87] text-white border-[#581c87]" : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#581c87]/50"}`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Locations (City, Country)</label>
                        <div className="flex flex-wrap gap-2 mb-2">
                          {preferences.locations.map((loc, i) => (
                            <span key={i} className="px-3 py-1 bg-[#581c87]/10 text-[#581c87] dark:text-purple-300 rounded-full text-sm flex items-center gap-1">
                              {loc}
                              <button onClick={() => setPreferences({...preferences, locations: preferences.locations.filter((_, idx) => idx !== i)})} className="hover:text-red-500"><Trash2 className="h-3 w-3" /></button>
                            </span>
                          ))}
                        </div>
                        <input 
                          type="text" 
                          value={locationInput}
                          onChange={(e) => setLocationInput(e.target.value)}
                          onKeyDown={handleAddLocation}
                          placeholder="e.g. Phnom Penh, Cambodia (Press Enter)"
                          className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm focus:border-[#581c87] outline-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Employment Types</label>
                        <div className="flex flex-wrap gap-2">
                          {["Full-time", "Part-time", "Internship", "Contract", "Temporary"].map(type => (
                            <button 
                              key={type}
                              onClick={() => toggleEmploymentType(type)}
                              className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${preferences.employmentTypes.includes(type) ? "bg-[#581c87] text-white border-[#581c87]" : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#581c87]/50"}`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Start Date</label>
                        <div className="flex flex-col sm:flex-row gap-3">
                          {["Immediately, I am actively applying", "Flexible, I am casually looking"].map(date => (
                            <label key={date} className="flex items-center gap-2 cursor-pointer">
                              <input 
                                type="radio" 
                                name="startDate" 
                                value={date}
                                checked={preferences.startDate === date}
                                onChange={() => setPreferences({...preferences, startDate: date})}
                                className="text-[#581c87] focus:ring-[#581c87]"
                              />
                              <span className="text-sm text-slate-700 dark:text-slate-300">{date}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
                    <button 
                      onClick={() => setCurrentStep(1)}
                      className="px-6 py-3 text-slate-500 font-bold hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-2"
                    >
                      <ChevronLeft className="h-4 w-4" /> Back
                    </button>
                    <button 
                      onClick={() => setCurrentStep(3)}
                      className="px-8 py-3 bg-[#581c87] text-white rounded-xl font-bold hover:bg-purple-900 transition-all shadow-lg shadow-[#581c87]/20 flex items-center gap-2"
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Next Career */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-3xl p-8 border border-white/20 dark:border-slate-800/50 shadow-sm space-y-8"
                >
                  <h2 className="text-2xl font-bold text-center mb-2">What role are you aiming for?</h2>
                  
                  <div className="relative max-w-2xl mx-auto">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {targetRoles.map((role) => (
                        <span key={role} className="px-4 py-2 bg-[#581c87]/10 text-[#581c87] dark:text-purple-300 rounded-full text-sm font-bold flex items-center gap-2 border border-[#581c87]/20">
                          {role}
                          <button onClick={() => removeTargetRole(role)} className="hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
                        </span>
                      ))}
                    </div>
                    {targetRoles.length < 5 && (
                      <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input 
                          type="text" 
                          value={targetRoleInput}
                          onChange={handleTargetRoleChange}
                          onKeyDown={handleAddTargetRole}
                          onFocus={() => {
                            if (targetRoleInput.length > 0) setShowAutocomplete(true);
                          }}
                          placeholder="Search roles (e.g. Digital Marketing Manager)..."
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 focus:border-[#581c87] outline-none transition-all text-lg shadow-sm"
                        />
                        {showAutocomplete && filteredRoles.length > 0 && (
                          <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto">
                            {filteredRoles.map(role => (
                              <button
                                key={role}
                                onClick={() => handleRoleSelect(role)}
                                className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors border-b border-slate-100 dark:border-slate-800 last:border-0"
                              >
                                {role}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="max-w-3xl mx-auto">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Popular in Cambodia:</p>
                    <div className="flex flex-wrap gap-2">
                      {popularRoles.map((role) => (
                        <button
                          key={role}
                          onClick={() => handleRoleSelect(role)}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                            targetRoles.includes(role) 
                              ? "bg-[#581c87] text-white shadow-md shadow-[#581c87]/20" 
                              : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#581c87]/50"
                          }`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>

                  <AnimatePresence>
                    {targetRoles.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="overflow-hidden"
                      >
                        <div className="bg-[#581c87]/5 dark:bg-[#581c87]/10 border border-[#581c87]/20 rounded-2xl p-6 mt-6 max-w-3xl mx-auto">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-[#581c87] text-white flex items-center justify-center shrink-0">
                              <Target className="h-6 w-6" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                                You&apos;re <span className="text-[#581c87] dark:text-purple-400">{roleAnalysis?.matchPercentage || 68}%</span> toward {targetRoles[targetRoles.length - 1]}
                              </h3>
                              
                              <div className="mt-4 space-y-3">
                                <div>
                                  <p className="text-xs font-bold text-slate-500 uppercase mb-2">Missing Skills:</p>
                                  <div className="flex flex-wrap gap-2">
                                    {(roleAnalysis?.missingSkills || ["Adobe Suite", "Google Analytics", "Team Leadership"]).map((skill, i) => (
                                      <span key={i} className="px-2 py-1 rounded bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-bold">{skill}</span>
                                    ))}
                                  </div>
                                </div>
                                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                                  Estimated path: <span className="text-slate-900 dark:text-white font-bold">3 months</span>
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="max-w-3xl mx-auto bg-slate-900 text-white rounded-2xl p-6 relative overflow-hidden mt-8">
                    <div className="absolute right-0 top-0 w-64 h-64 bg-purple-500/20 blur-[80px] rounded-full pointer-events-none" />
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                      <div>
                        <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                          <Video className="h-5 w-5 text-purple-400" /> RECORD A 30-SECOND VIDEO PITCH
                        </h3>
                        <p className="text-slate-300 text-sm mb-1">(Optional but recommended)</p>
                        <p className="text-purple-200 text-sm font-medium">Candidates with video get 3x more interview invitations.</p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
                        <button className="px-6 py-3 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
                          <Play className="h-4 w-4" /> Record Now
                        </button>
                        <button className="px-6 py-3 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700 transition-colors">
                          Skip for now
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between pt-6 border-t border-slate-100 dark:border-slate-800 max-w-3xl mx-auto">
                    <button 
                      onClick={() => setCurrentStep(2)}
                      className="px-6 py-3 text-slate-500 font-bold hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-2"
                    >
                      <ChevronLeft className="h-4 w-4" /> Back
                    </button>
                    <button 
                      className="px-8 py-3 bg-[#581c87] text-white rounded-xl font-bold hover:bg-purple-900 transition-all shadow-lg shadow-[#581c87]/20 flex items-center gap-2"
                    >
                      🚀 Create My Profile & Find Matches
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar - AI Assistant (Redesigned) */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-24"
            >
              {/* Glassmorphism AI Adviser Card */}
              <div className="relative overflow-hidden bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-[0_8px_32px_0_rgba(88,28,135,0.05)]">
                {/* Decorative background elements */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#581c87]/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/20 dark:border-slate-700/50">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#581c87] to-purple-500 flex items-center justify-center shadow-lg shadow-[#581c87]/20">
                      <Bot className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-lg tracking-tight">AI Career Adviser</h4>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <p className="text-xs font-medium text-slate-500">Online & Ready</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md rounded-2xl p-5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed shadow-sm border border-white/50 dark:border-slate-700/50 relative"
                      >
                        {/* Chat bubble tail */}
                        <div className="absolute -top-2 left-6 w-4 h-4 bg-white/60 dark:bg-slate-800/60 border-t border-l border-white/50 dark:border-slate-700/50 transform rotate-45" />
                        <span className="relative z-10">{aiGuidance}</span>
                      </motion.div>
                      
                      {profileData?.feedback && currentStep === 2 && (
                        <motion.div
                          key="feedback"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-[#581c87]/5 dark:bg-[#581c87]/20 rounded-2xl p-5 text-sm text-[#581c87] dark:text-purple-300 leading-relaxed mt-4 border border-[#581c87]/20 space-y-4"
                        >
                          <div>
                            <strong className="block mb-1 flex items-center gap-1.5"><Sparkles className="h-4 w-4"/> Suggestion:</strong> 
                            <p>{profileData.feedback.general}</p>
                          </div>
                          
                          {profileData.feedback.technicalSkillsToAdd && profileData.feedback.technicalSkillsToAdd.length > 0 && (
                            <div>
                              <strong className="block mb-1 text-xs uppercase tracking-wider">Technical Skills to Add:</strong>
                              <div className="flex flex-wrap gap-1">
                                {profileData.feedback.technicalSkillsToAdd.map((skill, i) => (
                                  <span key={i} className="px-2 py-1 bg-[#581c87]/10 rounded-md text-xs font-medium">{skill}</span>
                                ))}
                              </div>
                            </div>
                          )}

                          {profileData.feedback.softSkillsToAdd && profileData.feedback.softSkillsToAdd.length > 0 && (
                            <div>
                              <strong className="block mb-1 text-xs uppercase tracking-wider">Soft/Leadership Skills:</strong>
                              <div className="flex flex-wrap gap-1">
                                {profileData.feedback.softSkillsToAdd.map((skill, i) => (
                                  <span key={i} className="px-2 py-1 bg-[#581c87]/10 rounded-md text-xs font-medium">{skill}</span>
                                ))}
                              </div>
                            </div>
                          )}

                          {profileData.feedback.marketBenchmark && (
                            <div className="bg-white/50 dark:bg-slate-900/50 p-3 rounded-xl border border-[#581c87]/10">
                              <strong className="block mb-1 text-xs uppercase tracking-wider flex items-center gap-1"><Target className="h-3 w-3"/> Market Benchmark:</strong>
                              <p className="text-xs italic">{profileData.feedback.marketBenchmark}</p>
                            </div>
                          )}
                        </motion.div>
                      )}

                      {currentStep === 3 && targetRoles.length > 0 && (
                        <motion.div
                          key="step3-adviser"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-[#581c87]/5 dark:bg-[#581c87]/20 rounded-2xl p-5 text-sm text-[#581c87] dark:text-purple-300 leading-relaxed mt-4 border border-[#581c87]/20"
                        >
                          <strong className="block mb-2 flex items-center gap-1.5"><Target className="h-4 w-4"/> Role Analysis: {targetRoles[targetRoles.length - 1]}</strong> 
                          
                          {isAnalyzingRole ? (
                            <div className="flex items-center justify-center p-4">
                              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#581c87] dark:border-purple-400"></div>
                            </div>
                          ) : roleAnalysis ? (
                            <div className="space-y-3">
                              <div className="bg-white/50 dark:bg-slate-900/50 p-3 rounded-xl border border-[#581c87]/10">
                                <strong className="block text-xs uppercase tracking-wider mb-1">Fit Summary</strong>
                                <p className="text-xs">{roleAnalysis.fitSummary}</p>
                              </div>
                              <div className="bg-white/50 dark:bg-slate-900/50 p-3 rounded-xl border border-[#581c87]/10">
                                <strong className="block text-xs uppercase tracking-wider mb-1">Key Strengths</strong>
                                <p className="text-xs">{roleAnalysis.keyStrengths}</p>
                              </div>
                              <div className="bg-white/50 dark:bg-slate-900/50 p-3 rounded-xl border border-[#581c87]/10">
                                <strong className="block text-xs uppercase tracking-wider mb-1">Potential Gaps</strong>
                                <p className="text-xs">{roleAnalysis.potentialGaps}</p>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <div className="bg-white/50 dark:bg-slate-900/50 p-3 rounded-xl border border-[#581c87]/10">
                                <strong className="block text-xs uppercase tracking-wider mb-1">Fit Summary</strong>
                                <p className="text-xs">Based on your profile, you have a strong foundation for this role, matching approximately 68% of typical requirements.</p>
                              </div>
                              <div className="bg-white/50 dark:bg-slate-900/50 p-3 rounded-xl border border-[#581c87]/10">
                                <strong className="block text-xs uppercase tracking-wider mb-1">Key Strengths</strong>
                                <p className="text-xs">Your experience in {profileData?.skills?.[0] || 'your current field'} aligns well with the core requirements of this position.</p>
                              </div>
                              <div className="bg-white/50 dark:bg-slate-900/50 p-3 rounded-xl border border-[#581c87]/10">
                                <strong className="block text-xs uppercase tracking-wider mb-1">Potential Gaps</strong>
                                <p className="text-xs">Consider acquiring the missing skills highlighted to boost your match rate and stand out to employers.</p>
                              </div>
                            </div>
                          )}
                          <div className="mt-4 pt-4 border-t border-[#581c87]/20">
                            <p className="font-bold text-xs text-center">Ready to proceed? Click &quot;Create My Profile & Find Matches&quot; below!</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Minimalist Tips Widget */}
              <div className="mt-6 p-6 rounded-3xl bg-slate-900 text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-[#581c87]/40 to-transparent opacity-50" />
                <div className="relative z-10">
                  <h5 className="font-bold mb-4 flex items-center gap-2 text-sm tracking-widest uppercase text-purple-300">
                    <Sparkles className="h-4 w-4" />
                    Pro Tips
                  </h5>
                  <ul className="space-y-4 text-sm text-slate-300 font-medium">
                    {currentStep === 1 && (
                      <>
                        <li className="flex gap-3 items-start">
                          <div className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0 shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
                          <span>Use a PDF resume for the most accurate extraction.</span>
                        </li>
                        <li className="flex gap-3 items-start">
                          <div className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0 shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
                          <span>Ensure your LinkedIn profile is set to public.</span>
                        </li>
                      </>
                    )}
                    {currentStep === 2 && (
                      <>
                        <li className="flex gap-3 items-start">
                          <div className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0 shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
                          <span>Verified skills rank you 40% higher in employer searches.</span>
                        </li>
                      </>
                    )}
                    {currentStep === 3 && (
                      <>
                        <li className="flex gap-3 items-start">
                          <div className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0 shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
                          <span>Be specific with your target role to get better matches.</span>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
    </div>
  );
}
