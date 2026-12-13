
import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequests, removeRequest } from "../redux/slices/requestSlice";
import { Check, X, MapPin, Heart } from "lucide-react";

const Request = () => {
  const dispatch = useDispatch();
  const requestsData = useSelector((store) => store.requests);
  const [error, setError] = useState("");

  useEffect(() => {
      fetchRequest();
  }, []);

  const fetchRequest = async () => {
    try {
        setError("");

        const requestsReceivedData = await axios.get(
          `${BASE_URL}/user/requests/received`,
          {
              withCredentials: true,
          }
        );
          dispatch(addRequests(requestsReceivedData.data.data));
      } catch (error) {
        setError(
          error?.response?.data?.message || "Something went wrong"
        );
          //console.log(error);
    }
  };

      

      const handleReviewRequests = async(status,id) => {
        try {
            const res = await axios.post(`${BASE_URL}/request/review/${status}/${id}`,
              {},
              {
                withCredentials:true
              }
            );
            //console.log("request review ");
            //console.log( res.data.data)
            dispatch(removeRequest(id));
          
        } catch (error) {
          setError(error?.message);
          //console.log(error.message)
        }
        
      };

  return (
    <div className="min-h-screen bg-linear-to-br from-rose-50 via-pink-50 to-fuchsia-50 px-4 py-6 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Requests Received
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              People who are interested in connecting with you
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1.5 text-sm font-semibold text-rose-600">
            <Heart
              size={15}
              fill="currentColor"
            />

            {requestsData?.length || 0}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Request Cards */}
        <div className="grid gap-4 md:grid-cols-2">

          {requestsData?.map((request) => (

            <div
              key={request?.fromUserId?._id}
              className="
                overflow-hidden
                rounded-2xl
                border
                border-rose-100
                bg-white
                shadow-sm
                transition-all
                duration-200
                hover:-translate-y-1
                hover:border-rose-200
                hover:shadow-lg
              "
            >

              <div className="p-4 sm:p-5">

                <div className="flex gap-4">

                  {/* Profile Image */}
                  <div className="avatar shrink-0">

                    <div className="w-20 overflow-hidden rounded-2xl ring-2 ring-rose-100 sm:w-24">
                      <img
                        src={request?.fromUserId?.photoUrl}
                        alt={request?.fromUserId?.firstName}
                        className="h-full w-full object-cover"
                      />
                    </div>

                  </div>

                  {/* User Info */}
                  <div className="min-w-0 flex-1">

                    <div className="flex items-start justify-between gap-2">

                      <div className="min-w-0">

                        <h2 className="truncate text-lg font-bold text-gray-900">
                          {`${request?.fromUserId?.firstName} ${request?.fromUserId?.lastName}`},{" "}
                          {request?.fromUserId?.age || 0}
                        </h2>

                        <div className="mt-1 flex items-center gap-1 text-sm text-gray-500">

                          <MapPin
                            size={14}
                            className="text-rose-500"
                          />

                          <span className="truncate">
                            Delhi, India
                          </span>

                        </div>

                      </div>

                      {/* New Badge */}
                      <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-600">
                        New
                      </span>

                    </div>

                    {/* Mutual */}
                    <p className="mt-2 text-xs text-gray-400">
                      5 mutual interests
                    </p>

                    {/* Interests */}
                    <div className="mt-2 flex flex-wrap gap-1.5">

                      <span className="rounded-full bg-pink-50 px-2.5 py-1 text-xs font-medium text-pink-600">
                        Travel
                      </span>

                      <span className="rounded-full bg-fuchsia-50 px-2.5 py-1 text-xs font-medium text-fuchsia-600">
                        Music
                      </span>

                      <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-600">
                        Coffee
                      </span>

                    </div>

                  </div>

                </div>

                {/* Actions */}
                <div className="mt-4 grid grid-cols-2 gap-2">

                  {/* Decline */}
                  <button
                    onClick={() =>
                      handleReviewRequests("rejected",request?._id)
                    }
                    className="
                      btn
                      btn-sm
                      border-red-200
                      bg-white
                      text-red-500
                      hover:border-red-300
                      hover:bg-red-50
                    "
                  >
                    <X size={17} />
                    Decline
                  </button>

                  {/* Accept */}
                  <button
                    onClick={() =>
                       handleReviewRequests("accepted",request?._id)
                    }
                    className="
                      btn
                      btn-sm
                      border-none
                      bg-linear-to-r
                      from-rose-500
                      to-pink-500
                      text-white
                      shadow-sm
                      hover:from-rose-600
                      hover:to-pink-600
                    "
                  >
                    <Check size={17} />
                    Accept
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* Empty State */}
        {requestsData?.length === 0 && (

          <div className="flex min-h-100 items-center justify-center">

            <div className="text-center">

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-100">

                <Heart
                  size={28}
                  className="text-rose-400"
                />

              </div>

              <h2 className="text-lg font-semibold text-gray-800">
                No requests yet
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                New connection requests will appear here.
              </p>

            </div>

          </div>

        )}

      </div>

    </div>
  );
};

export default Request;

