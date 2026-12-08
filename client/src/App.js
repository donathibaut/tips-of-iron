import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";

import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";
import Footer from "./components/Footer/Footer";

// LOGIN
const Login = lazy(() => import("./pages/Login/Login"));

// PROFILE
const Profile = lazy(() => import("./pages/Profile/Profile"));

// RESULTS
const Results = lazy(() => import("./pages/Results/Results"));

// CRUD USER
const UserCreate = lazy(
  () => import("./pages/Editor/UserEditor/UserCreate/UserCreate"),
);
const UserUpdate = lazy(
  () => import("./pages/Editor/UserEditor/UserUpdate.js/UserUpdate"),
);

// CRUD TOPIC
const Topic = lazy(() => import("./pages/Topic/Topic"));
const MyTopics = lazy(() => import("./pages/MyTopics/MyTopics"));
const TopicEditor = lazy(
  () => import("./pages/Editor/TopicEditor/TopicEditor"),
);

// NORMS
const Accessibility = lazy(
  () => import("./pages/Norms/Accessibility/Accessibility"),
);
const LegalNotice = lazy(() => import("./pages/Norms/LegalNotice/LegalNotice"));
const PersonalData = lazy(
  () => import("./pages/Norms/PersonalData/PersonalData"),
);
const Cookies = lazy(() => import("./pages/Norms/Cookies/Cookies"));

export default function App() {
  return (
    <div className="App">
      <Header />
      <Suspense fallback={<p className="loading">Loading...</p>}>
        <Routes>
          <Route path="/" element={<Home />}></Route>

          {/* LOGIN */}
          <Route path="/login" element={<Login />}></Route>

          {/* PROFILE */}
          <Route path="/profile" element={<Profile />}></Route>

          {/* RESULTS */}
          <Route
            path="/results/categories/:category"
            element={<Results />}
          ></Route>
          <Route path="/results" element={<Results />}></Route>

          {/* CRUD USER */}
          <Route path="/new-user" element={<UserCreate />}></Route>
          <Route path="/update-user" element={<UserUpdate />}></Route>

          {/* CRUD TOPIC */}
          <Route path="/topic/:title" element={<Topic />}></Route>
          <Route path="/my-topics" element={<MyTopics />}></Route>
          <Route path="/topic-editor" element={<TopicEditor />}></Route>
          <Route path="/topic-editor/:title" element={<TopicEditor />}></Route>

          {/* NORMS */}
          <Route path="/accessibility" element={<Accessibility />}></Route>
          <Route path="/legal-notice" element={<LegalNotice />}></Route>
          <Route path="/personal-data" element={<PersonalData />}></Route>
          <Route path="/cookies" element={<Cookies />}></Route>
        </Routes>
      </Suspense>
      <Footer />
    </div>
  );
}
