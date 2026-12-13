
import axios from "axios";
import React, { useState } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../redux/slices/feedSlice";
import { Heart, X, UserRound, Loader2, Sparkles } from "lucide-react";

const UserCard = ({ user }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  if (!user) return null;

  const {
    _id,
    firstName,
    lastName,
    about,
    photoUrl,
    age,
    gender,
  } = user;

  const sendRequest = async (status) => {
    try {
      setError("");
      setLoading(status);

      await axios.post(
        `${BASE_URL}/request/send/${status}/${_id}`,
        {},
        { withCredentials: true }
      );

      dispatch(removeUserFromFeed(_id));
    } catch (err) {
      setError(
        err?.response?.data?.message || "Something went wrong. Try again."
      );
    } finally {
      setLoading("");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="rounded-3xl bg-[#1B1B22] border border-white/10 p-5 sm:p-7 shadow-xl">

        {/* Profile Photo */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full p-1 bg-gradient-to-tr from-pink-500 via-purple-500 to-orange-300 shadow-lg shadow-pink-500/20">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={`${firstName}'s profile`}
                  className="w-full h-full rounded-full object-cover border-4 border-[#1B1B22]"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-[#292934] flex items-center justify-center border-4 border-[#1B1B22]">
                  <UserRound size={65} className="text-pink-300" />
                </div>
              )}
            </div>

            <div className="absolute bottom-3 right-2 bg-pink-500 rounded-full p-2 border-4 border-[#1B1B22]">
              <Heart size={16} fill="white" className="text-white" />
            </div>
          </div>
        </div>

        {/* Name */}
        <div className="text-center mt-5">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              {firstName} {lastName}
            </h2>
            {age != null && (
              <span className="text-lg text-pink-300 font-medium">
                {age}
              </span>
            )}
          </div>

          {gender && (
            <p className="text-sm text-gray-400 mt-2">
              {gender}
            </p>
          )}
        </div>

        {/* About */}
        <div className="mt-6 rounded-2xl bg-[#252530] p-4">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={16} className="text-pink-400" />
            <h3 className="text-sm font-semibold text-pink-300">
              About me
            </h3>
          </div>

          <p className="text-sm leading-6 text-gray-300 text-center">
            {about || "No bio available yet."}
          </p>
        </div>

        {/* Error */}
        {error && (
          <p className="text-sm text-red-400 text-center mt-4">
            {error}
          </p>
        )}

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            onClick={() => sendRequest("ignored")}
            disabled={!!loading}
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#30303B] text-gray-200 hover:bg-red-500/20 hover:text-red-400 transition disabled:opacity-50"
          >
            {loading === "ignored" ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <X size={19} />
            )}
            Pass
          </button>

          <button
            onClick={() => sendRequest("interested")}
            disabled={!!loading}
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-pink-500 text-white font-semibold hover:bg-pink-400 transition disabled:opacity-50"
          >
            {loading === "interested" ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Heart size={18} fill="white" />
            )}
            Like
          </button>
        </div>

        <p className="text-center text-xs text-gray-500 mt-5">
          Discover something meaningful with tryst.
        </p>
      </div>
    </div>
  );
};

export default UserCard;
  