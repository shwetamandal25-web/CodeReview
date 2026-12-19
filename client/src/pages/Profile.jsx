
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyProfile, updateMyProfile } from "../services/authApi";
import useAuth from "../hooks/useAuth";
import "./Profile.css";

function Profile() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [user, setUser] = useState({});
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState("");
    const [bio, setBio] = useState("");
    const [skills, setSkills] = useState("");
    const [profileImage, setProfileImage] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchProfile() {
            if (!localStorage.getItem("token")) {
                navigate("/login");
                return;
            }

            try {
                const data = await getMyProfile();
                const profile = data.user || data;

                setUser(profile);
                setName(profile.name || "");
                setBio(profile.bio || "");
                setSkills((profile.skills || []).join(", "));
                setProfileImage(profile.profileImage || "");
            } catch (err) {
                setError(err.message || "Unable to load profile.");
            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, [navigate]);

    async function handleUpdateProfile(e) {
        e.preventDefault();
        setError("");

        try {
            setSaving(true);

            const data = await updateMyProfile({
                name,
                bio,
                skills: skills.split(",").map((skill) => skill.trim()).filter(Boolean),
                profileImage
            });

            const updatedUser = data.user || data;

            setUser(updatedUser);

            const token = localStorage.getItem("token");
            login(updatedUser, token);

            setEditing(false);
            alert(data.message || "Profile updated successfully!");
        } catch (err) {
            setError(err.message || "Unable to update profile.");
        } finally {
            setSaving(false);
        }
    }

    function handleCancel() {
        setEditing(false);
        setError("");
        setName(user.name || "");
        setBio(user.bio || "");
        setSkills((user.skills || []).join(", "));
        setProfileImage(user.profileImage || "");
    }

    const initial = user.name
        ? user.name.charAt(0).toUpperCase()
        : "U";

    if (loading) {
        return (
            <div className="profile-page profile-loading">
                <div className="profile-loader"></div>
                <h3>Loading your profile...</h3>
                <p>Getting your account information ready.</p>
            </div>
        );
    }

    return (
        <div className="profile-page">
            <div className="profile-glow profile-glow-blue"></div>
            <div className="profile-glow profile-glow-green"></div>

            <div className="profile-content">

                <div className="profile-heading">
                    <div>
                        <span className="profile-eyebrow">✦ YOUR ACCOUNT</span>
                        <h1>My <span>Profile</span></h1>
                        <p>Manage your developer identity and personal information.</p>
                    </div>

                    <div className="profile-heading-badge">
                        <span></span> PERSONAL SPACE
                    </div>
                </div>

                {error && (
                    <div className="profile-error">
                        <span>⚠</span>
                        {error}
                    </div>
                )}

                <div className="profile-layout">

                    <div className="profile-sidebar-card">
                        <div className="profile-cover">
                            <div className="profile-cover-decoration">&lt;/&gt;</div>
                            <div className="profile-cover-decoration second">{ }</div>
                        </div>

                        <div className="profile-identity">
                            <div className="profile-avatar">
                                {user.profileImage ? (
                                    <img src={user.profileImage} alt="Profile" />
                                ) : (
                                    initial
                                )}
                            </div>

                            <h2>{user.name || "User"}</h2>
                            <p className="profile-email">
                                {user.email || "No email available"}
                            </p>

                            <div className="profile-account-status">
                                <span></span> Account Active
                            </div>
                        </div>

                        <div className="profile-identity-divider"></div>

                        <div className="profile-account-info">
                            <div>
                                <span>ACCOUNT ID</span>
                                <strong>{user.id || user._id || "Not available"}</strong>
                            </div>

                            <div>
                                <span>PROFILE STATUS</span>
                                <strong className="profile-status-text">Personal Profile</strong>
                            </div>
                        </div>

                        <div className="profile-sidebar-footer">
                            <span>💻</span>
                            <p>Keep building. Keep growing.</p>
                        </div>
                    </div>

                    <div className="profile-main-card">

                        <div className="profile-main-header">
                            <div>
                                <span className="profile-section-eyebrow">PROFILE OVERVIEW</span>
                                <h2>{editing ? "Edit Your Profile" : "Personal Information"}</h2>
                                <p>
                                    {editing
                                        ? "Update your details and let the community know more about you."
                                        : "Your personal details and developer skills."}
                                </p>
                            </div>

                            {!editing && (
                                <button
                                    className="profile-edit-btn"
                                    onClick={() => {
                                        setError("");
                                        setEditing(true);
                                    }}
                                >
                                    <span>✎</span> Edit Profile
                                </button>
                            )}
                        </div>

                        {editing ? (
                            <form onSubmit={handleUpdateProfile}>
                                <div className="profile-form-grid">

                                    <div className="profile-detail-item">
                                        <label>Full Name</label>
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Enter your full name"
                                            required
                                            maxLength={100}
                                        />
                                    </div>

                                    <div className="profile-detail-item">
                                        <label>Email Address</label>
                                        <input
                                            type="email"
                                            value={user.email || ""}
                                            disabled
                                        />
                                        <small>Email address cannot be changed here.</small>
                                    </div>

                                    <div className="profile-detail-item profile-full-width">
                                        <label>Bio</label>
                                        <textarea
                                            value={bio}
                                            onChange={(e) => setBio(e.target.value)}
                                            placeholder="Tell us about yourself..."
                                            maxLength={300}
                                        />
                                        <small>{bio.length}/300 characters</small>
                                    </div>

                                    <div className="profile-detail-item profile-full-width">
                                        <label>Skills</label>
                                        <input
                                            type="text"
                                            value={skills}
                                            onChange={(e) => setSkills(e.target.value)}
                                            placeholder="React, JavaScript, Python"
                                        />
                                        <small>Separate each skill with a comma.</small>
                                    </div>

                                    <div className="profile-detail-item profile-full-width">
                                        <label>Profile Image URL</label>
                                        <input
                                            type="url"
                                            value={profileImage}
                                            onChange={(e) => setProfileImage(e.target.value)}
                                            placeholder="https://example.com/image.jpg"
                                        />

                                        {profileImage && (
                                            <div className="profile-image-preview">
                                                <img
                                                    src={profileImage}
                                                    alt="Profile preview"
                                                    onError={(e) => {
                                                        e.currentTarget.style.display = "none";
                                                    }}
                                                    onLoad={(e) => {
                                                        e.currentTarget.style.display = "block";
                                                    }}
                                                />
                                                <span>Image Preview</span>
                                            </div>
                                        )}
                                    </div>

                                </div>

                                <div className="profile-form-actions">
                                    <button
                                        type="button"
                                        className="profile-cancel-btn"
                                        onClick={handleCancel}
                                        disabled={saving}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="profile-save-btn"
                                        disabled={saving}
                                    >
                                        {saving ? "Saving..." : "Save Changes"}
                                        {!saving && <span>→</span>}
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <>
                                <div className="profile-details-grid">

                                    <div className="profile-info-box">
                                        <span className="profile-info-icon blue">♙</span>
                                        <div>
                                            <span>FULL NAME</span>
                                            <strong>{user.name || "Not available"}</strong>
                                        </div>
                                    </div>

                                    <div className="profile-info-box">
                                        <span className="profile-info-icon green">@</span>
                                        <div>
                                            <span>EMAIL ADDRESS</span>
                                            <strong>{user.email || "Not available"}</strong>
                                        </div>
                                    </div>

                                    <div className="profile-info-box profile-full-width">
                                        <span className="profile-info-icon green">✎</span>
                                        <div>
                                            <span>ABOUT ME</span>
                                            <strong>{user.bio || "No bio added yet. Tell the community about yourself!"}</strong>
                                        </div>
                                    </div>

                                    <div className="profile-info-box profile-full-width profile-skills-box">
                                        <span className="profile-info-icon blue">&lt;/&gt;</span>
                                        <div>
                                            <span>TECHNICAL SKILLS</span>

                                            {user.skills?.length ? (
                                                <div className="profile-skills-list">
                                                    {user.skills.map((skill, index) => (
                                                        <span key={`${skill}-${index}`}>
                                                            {skill}
                                                        </span>
                                                    ))}
                                                </div>
                                            ) : (
                                                <strong>No skills added yet.</strong>
                                            )}
                                        </div>
                                    </div>

                                </div>

                                <div className="profile-view-footer">
                                    <div>
                                        <span className="profile-footer-dot"></span>
                                        Your profile is up to date
                                    </div>

                                    <button
                                        onClick={() => navigate("/explore-code")}
                                    >
                                        Explore Community <span>→</span>
                                    </button>
                                </div>
                            </>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;
