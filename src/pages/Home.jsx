import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Select from "react-select";
import Editor from "@monaco-editor/react";
import { HiOutlineCode } from "react-icons/hi";
import { IoCopy, IoClose } from "react-icons/io5";
import { BiExport } from "react-icons/bi";
import { LuRefreshCw } from "react-icons/lu";
import { AiOutlineExport } from "react-icons/ai";
import { GoogleGenAI } from "@google/genai";
import { API_key } from "../../helper";
import ClipLoader from "react-spinners/ClipLoader";
import { toast } from "react-toastify";

const Home = () => {
  const options = [
    { value: "html-css", label: "HTML + CSS" },
    { value: "html-tailwind", label: "HTML + Tailwind CSS" },
    { value: "html-css-js", label: "HTML + CSS + JS" },
    { value: "html-bootstrap", label: "HTML + Bootstrap" },
    { value: "html-tailwind-bootstrap", label: "HTML + Tailwind + Bootstrap" },
    { value: "html-css-reactjs", label: "HTML + CSS + ReactJS" },
  ];

  const [darkMode, setDarkMode] = useState(true); // default dark mode
  const [outputScreen, setOutputScreen] = useState(false);
  const [tab, setTab] = useState(1);
  const [prompt, setPrompt] = useState("");
  const [framework, setFramework] = useState(options[0]);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [isNewTabOpen, setIsNewTabOpen] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const ai = new GoogleGenAI({ apiKey: API_key });

  const extractCode = (response) => {
    const match = response.match(/```(?:\w+)?\n?([\s\S]*?)```/);
    return match ? match[1].trim() : response.trim();
  };

  // const getResponse = async () => {
  //   if (!prompt.trim()) {
  //     toast.error("Please describe your component!");
  //     return;
  //   }
  //   setLoading(true);
  //   try {
  //     const response = await ai.models.generateContent({
  //       model: "gemini-2.5-flash",
  //       contents: `Generate a responsive UI component for: ${prompt} using ${framework.label}. Return only code in fenced Markdown blocks.`,
  //     });
  //     setCode(extractCode(response.text));
  //     setOutputScreen(true);
  //   } catch (err) {
  //     console.error(err);
  //     toast.error("Failed to generate code!");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  async function getResponse() {
     if (!prompt.trim()) {
    toast.error("Please describe your component");
    return;
  }

  if (cooldown > 0) {
    toast.info(`Please wait ${cooldown}s before retrying ⏳`);
    return;
  }

     setLoading(true); 
     const response = await ai.models.generateContent(
      { 
        model: "gemini-2.5-flash", 
        contents: `You are an experienced programmer with expertise in web development and UI/UX design.You create modern,animated, and fully responsiveYou are an experienced programmer with expertise in web development and UI/UX design. 
        You create modern, animated, and fully responsive UI components. 
        You are highly skilled in HTML, CSS, Tailwind CSS, Bootstrap, JavaScript, React, Next.js, Vue.js, Angular, and more. 
        Now, generate a UI component for: ${prompt}
         Framework to use: ${framework.value}
         
         Requirements: 
         -The code must be clean, well-structured, and easy to understand.
         -Optimize for SEO where applicable. -Focus on creating a modern, animated, and responsive UI design. 
         -Include high-quality hover effects, shadows, animations, colors, and typography. 
         -Return ONLY the code, formatted properly in **Markdown fenced code blocks**. 
         -Do NOT include explanations, text, comments, or anything else besides the code. 
         -And give the whole code in a single HTML file., }); console.log(response.text); setCode(extractCode(response.text)); setOutputScreen(true); setLoding(false); `
        });
  console.log(response.text);
    setCode(extractCode(response.text));
    setOutputScreen(true);
    setLoading(false);
  }
         const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success("Code copied!");
    } catch {
      toast.error("Failed to copy!");
    }
  };

  const downloadFile = () => {
    const blob = new Blob([code], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "GenUI-Code.html";
    link.click();
    toast.success("File downloaded!");
  };

  const resetCode = () => {
    setCode("");
    setPrompt("");
    setOutputScreen(false);
    setTab(1);
  };

  const customStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: darkMode ? "#000" : "#fff",
      borderColor: darkMode ? "#222" : "#ccc",
    }),
    menu: (provided) => ({ ...provided, backgroundColor: darkMode ? "#000" : "#fff" }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected
        ? darkMode ? "#333" : "#ddd"
        : state.isFocused
        ? darkMode ? "#111" : "#eee"
        : darkMode ? "#000" : "#fff",
      color: darkMode ? "#fff" : "#000",
    }),
    singleValue: (provided) => ({ ...provided, color: darkMode ? "#fff" : "#000" }),
    placeholder: (provided) => ({ ...provided, color: darkMode ? "#888" : "#555" }),
  };

  return (
    <div className={`${darkMode ? "bg-[#09090B] text-white" : "bg-white text-black"} min-h-screen`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="flex flex-col md:flex-row items-start md:items-stretch gap-5 md:gap-8 px-5 md:px-24 mt-5">
        {/* Left Panel */}
        <div className={`${darkMode ? "bg-[#141319]" : "bg-gray-100"} flex-1 p-6 rounded-xl shadow-lg`}>
          <h3 className="text-2xl font-semibold">AI Component Generator</h3>
          <p className={`${darkMode ? "text-gray-400" : "text-gray-700"} mt-2`}>Describe your component and AI will generate the code.</p>

          <label className="block mt-4 font-semibold">Framework</label>
          <Select
            options={options}
            styles={customStyles}
            value={framework}
            onChange={setFramework}
            className="mt-2"
          />

          <label className="block mt-4 font-semibold">Component Description</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your component..."
            className={`${darkMode ? "bg-[#09090B] text-white" : "bg-white text-black"} w-full min-h-[180px] mt-2 p-3 rounded-xl resize-none border ${darkMode ? "border-gray-700" : "border-gray-300"}`}
          />

          <div className="flex justify-between items-center mt-4">
            <p className={`${darkMode ? "text-gray-400" : "text-gray-700"}`}>Click 'Generate' to get code</p>
            <button
              disabled={loading}
              onClick={getResponse}
              className={`px-5 py-3 rounded-lg font-semibold transition-colors ${
                darkMode ? "bg-gradient-to-r from-purple-400 to-purple-600 hover:opacity-80" : "bg-blue-400 hover:bg-blue-500 text-black"
              }`}
            >
              {loading ? "Generating..." : "Generate"}
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div className={`${darkMode ? "bg-[#141319]" : "bg-gray-100"} flex-1 relative rounded-xl h-[80vh] overflow-hidden shadow-lg`}>
          {!outputScreen ? (
            <div className="flex flex-col justify-center items-center h-full">
              {loading && <ClipLoader />}
              <div className="flex flex-col items-center mt-5">
                <div className="p-5 rounded-full bg-gradient-to-r from-purple-400 to-purple-600">
                  <HiOutlineCode className="text-3xl text-white" />
                </div>
                <p className={`${darkMode ? "text-gray-400" : "text-gray-700"} mt-4 text-center`}>Your component & code will appear here.</p>
              </div>
            </div>
          ) : (
            <>
              {/* Tabs */}
              <div className={`flex border-b ${darkMode ? "border-[#222]" : "border-gray-300"}`}>
                <button
                  className={`flex-1 py-2 transition-colors ${tab === 1 ? (darkMode ? "bg-[#333]" : "bg-gray-300") : "hover:bg-gray-200"}`}
                  onClick={() => setTab(1)}
                >
                  Code
                </button>
                <button
                  className={`flex-1 py-2 transition-colors ${tab === 2 ? (darkMode ? "bg-[#333]" : "bg-gray-300") : "hover:bg-gray-200"}`}
                  onClick={() => setTab(2)}
                >
                  Preview
                </button>
              </div>

              {/* Action Buttons */}
              <div className={`flex justify-end items-center gap-2 p-2 border-b ${darkMode ? "border-[#222]" : "border-gray-300"}`}>
                {tab === 1 ? (
                  <>
                    <button onClick={copyCode} className={`w-10 h-10 border rounded-xl flex items-center justify-center ${darkMode ? "border-zinc-800 hover:bg-[#333]" : "border-gray-300 hover:bg-gray-200"}`}>
                      <IoCopy className={darkMode ? "text-white" : "text-black"} />
                    </button>
                    <button onClick={downloadFile} className={`w-10 h-10 border rounded-xl flex items-center justify-center ${darkMode ? "border-zinc-800 hover:bg-[#333]" : "border-gray-300 hover:bg-gray-200"}`}>
                      <BiExport className={darkMode ? "text-white" : "text-black"} />
                    </button>
                    <button onClick={resetCode} className={`w-10 h-10 border rounded-xl flex items-center justify-center ${darkMode ? "border-zinc-800 hover:bg-[#333]" : "border-gray-300 hover:bg-gray-200"}`}>
                      <LuRefreshCw className={darkMode ? "text-white" : "text-black"} />
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => setIsNewTabOpen(true)} className={`w-10 h-10 border rounded-xl flex items-center justify-center ${darkMode ? "border-zinc-800 hover:bg-[#333]" : "border-gray-300 hover:bg-gray-200"}`}>
                      <AiOutlineExport className={darkMode ? "text-white" : "text-black"} />
                    </button>
                    <button onClick={resetCode} className={`w-10 h-10 border rounded-xl flex items-center justify-center ${darkMode ? "border-zinc-800 hover:bg-[#333]" : "border-gray-300 hover:bg-gray-200"}`}>
                      <LuRefreshCw className={darkMode ? "text-white" : "text-black"} />
                    </button>
                  </>
                )}
              </div>

              {/* Editor / Preview */}
              <div className="h-full">
                {tab === 1 ? (
                  <Editor
                    height="100%"
                    language="html"
                    theme={darkMode ? "vs-dark" : "light"}
                    value={code}
                  />
                ) : (
                  <iframe
                    srcDoc={code}
                    className="w-full h-full"
                    title="Preview"
                  />
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* New Tab Preview */}
      {isNewTabOpen && (
        <div className="fixed top-0 left-0 w-full h-full z-50 overflow-auto" style={{ backgroundColor: darkMode ? "#09090B" : "#fff", color: darkMode ? "#fff" : "#000" }}>
          <div className="flex justify-between items-center p-4 border-b" style={{ borderColor: darkMode ? "#222" : "#ccc" }}>
            <p className="font-bold">Preview</p>
            <button onClick={() => setIsNewTabOpen(false)} className={`w-10 h-10 border rounded-xl flex items-center justify-center ${darkMode ? "border-zinc-800 hover:bg-[#333]" : "border-gray-300 hover:bg-gray-200"}`}>
              <IoClose className={darkMode ? "text-white" : "text-black"} />
            </button>
          </div>
          <iframe srcDoc={code} className="w-full h-full"></iframe>
        </div>
      )}
    </div>
  );
};

export default Home;
