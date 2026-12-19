
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitCode } from "../services/codeApi";
import "./SubmitCode.css";

function SubmitCode() {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [language, setLanguage] = useState("");
    const [description, setDescription] = useState("");
    const [code, setCode] = useState("");
    const [tags, setTags] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first!");
            navigate("/login");
            return;
        }

        try {
            setLoading(true);

            await submitCode({
                title,
                language,
                description,
                code,
                tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean)
            });

            alert("Code submitted successfully!");

            setTitle("");
            setLanguage("");
            setDescription("");
            setCode("");
            setTags("");

            navigate("/dashboard");

        } catch (error) {
            alert(error.message || "Code submission failed!");
            console.error("Code submission error:", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="submit-code-container">
            <div className="submit-glow submit-glow-blue"></div>
            <div className="submit-glow submit-glow-green"></div>

            <div className="submit-code-layout">

                <aside className="submit-visual">
                    <div className="submit-brand">
                        <span>{"</>"}</span> CodeReview
                    </div>

                    <div className="submit-visual-content">
                        <span className="submit-tagline">✦ SHARE YOUR KNOWLEDGE</span>
                        <h1>
                            Your code.
                            <span> Your creativity.</span>
                            Let's build together.
                        </h1>
                        <p>
                            Every great developer grows by sharing ideas,
                            learning from others and getting better through feedback.
                        </p>
                    </div>

                    <div className="submit-code-art">
                        <div className="submit-orbit submit-orbit-one"></div>
                        <div className="submit-orbit submit-orbit-two"></div>

                        <div className="submit-float-icon float-code">{"</>"}</div>
                        <div className="submit-float-icon float-braces">{"{ }"}</div>
                        <div className="submit-float-icon float-star">✦</div>

                        <div className="submit-robot">🤖</div>

                        <div className="submit-robot-message">
                            <span></span>
                            Ready to share something awesome?
                        </div>
                    </div>

                    <div className="submit-visual-footer">
                        CODE <span>•</span> SHARE <span>•</span> GROW
                    </div>
                </aside>

                <section className="submit-form-section">
                    <div className="submit-code-card">

                        <div className="submit-card-heading">
                            <div className="submit-heading-icon">{"</>"}</div>
                            <div>
                                <span className="submit-small-label">CREATE SOMETHING GREAT</span>
                                <h2>Submit Your Code</h2>
                                <p>Share your work with the developer community.</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="submit-form-row">
                                <div className="submit-form-group">
                                    <label>Code Title</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. My React Portfolio"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        required
                                        maxLength={100}
                                    />
                                </div>

                                <div className="submit-form-group">
                                    <label>Programming Language</label>
                                    <select
                                        value={language}
                                        onChange={(e) => setLanguage(e.target.value)}
                                        required
                                    >
                                        <option value="">Select Language</option>
                                        <option value="JavaScript">JavaScript</option>
                                        <option value="Python">Python</option>
                                        <option value="Java">Java</option>
                                        <option value="C">C</option>
                                        <option value="C++">C++</option>
                                        <option value="HTML">HTML</option>
                                        <option value="CSS">CSS</option>
                                        <option value="TypeScript">TypeScript</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div className="submit-form-group">
                                <label>Description</label>
                                <textarea
                                    placeholder="Tell the community what your code does..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                    maxLength={500}
                                    rows={3}
                                />
                                <div className="submit-character-count">
                                    {description.length}/500 characters
                                </div>
                            </div>

                            <div className="submit-form-group">
                                <div className="submit-code-label">
                                    <label>Your Code</label>
                                    <span>CODE EDITOR</span>
                                </div>

                                <div className="submit-editor">
                                    <div className="submit-editor-top">
                                        <div className="submit-editor-dots">
                                            <span></span>
                                            <span></span>
                                            <span></span>
                                        </div>
                                        <span>your-code.{language === "Python" ? "py" : language === "JavaScript" ? "js" : language === "HTML" ? "html" : language === "CSS" ? "css" : "txt"}</span>
                                        <span className="submit-editor-status">● Ready</span>
                                    </div>

                                    <textarea
                                        className="code-input"
                                        placeholder="// Start writing or paste your code here..."
                                        value={code}
                                        onChange={(e) => setCode(e.target.value)}
                                        required
                                        rows={12}
                                        spellCheck="false"
                                    />
                                </div>
                            </div>

                            <div className="submit-form-group">
                                <label>Tags</label>
                                <input
                                    type="text"
                                    placeholder="React, API, Authentication..."
                                    value={tags}
                                    onChange={(e) => setTags(e.target.value)}
                                />
                                <small>Separate multiple tags with commas.</small>
                            </div>

                            <button
                                type="submit"
                                className="submit-main-button"
                                disabled={loading}
                            >
                                {loading ? "Submitting your code..." : "Submit Your Code"}
                                {!loading && <span> →</span>}
                            </button>

                            <p className="submit-bottom-note">
                                ✨ Your contribution helps developers grow together.
                            </p>

                        </form>
                    </div>
                </section>

            </div>
        </div>
    );
}

export default SubmitCode;
