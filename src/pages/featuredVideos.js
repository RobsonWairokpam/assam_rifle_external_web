import React from "react";
import { useTranslation } from "react-i18next";

const FeaturedVideos = () => {
  const { t } = useTranslation();

  const getYoutubeIdFromUrl = (url) => {
    let id = "";
    if (url.includes("youtu.be/")) {
      id = url.split("youtu.be/")[1];
    } else if (url.includes("youtube.com/watch?v=")) {
      id = url.split("v=")[1];
    }
    if (id.includes("?")) id = id.split("?")[0];
    if (id.includes("&")) id = id.split("&")[0];
    return id;
  };

  const videos = [
    {
      id: 1,
      title: t("assamRiflesRecruitmentTraining"),
      youtubeUrl: "https://youtu.be/eM2rURWoEjo?si=WmoLBtAxut-kzaPa",
      description: t("recruitmentTrainingDescription"),
    },
    {
      id: 2,
      title: t("assamRiflesCommunityService"),
      youtubeUrl: "https://youtu.be/ZQRMlqw1MuI?si=RVov4651-TrNPOq6",
      description: t("communityServiceDescription"),
    },
    {
      id: 3,
      title: t("historyOfAssamRifles"),
      youtubeUrl: "https://youtu.be/B2FExbf-rvk?si=OQyqA8B4tsJMCG06",
      description: t("historyDescription"),
    },
    {
      id: 4,
      title: t("guardiansOfNortheast"),
      youtubeUrl: "https://youtu.be/DZQc7g4FlRc?si=p9Wj_9lXnwhiIts-",
      description: t("guardiansDescription"),
    },
    {
      id: 5,
      title: t("trainingExercises"),
      youtubeUrl: "https://youtu.be/RYTztE7PkYI?si=clHDR1VJdVWI21lu",
      description: t("trainingDescription"),
    },
    {
      id: 6,
      title: t("culturalPrograms"),
      youtubeUrl: "https://youtu.be/t6G_pFpOWXQ?si=hVi8I4IQyvOlX74c",
      description: t("culturalDescription"),
    },
  ];

  return (
    // <div>
    //   <h3>safgshf</h3>
    //   <video
    //     width="640"
    //     height="360"
    //     controls
    //     poster="/images/video-thumbnail-placeholder.jpg"
    //   >
    //     {/* <source
    //       src="https://www.w3schools.com/html/mov_bbb.mp4"
    //       type="video/mp4"
    //     /> */}

    //      <source
    //       src="data:video/mp4;base64,featuredVideos/5d6bff8a978c7060ce7a54f8a033ff11.mp4"
    //       type="video/mp4"
    //     />
    //     Your browser does not support the video tag.
    //   </video>
    // </div>

    ///
    //fsdghh
    <div className="w-[95%] md:w-[75%] mx-auto px-6 py-6 min-h-screen ">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-full h-52 bg-cover bg-center rounded-lg shadow-md bg-[url('/images/features-photos.jpg')]"></div>
          <h1 className="text-3xl md:text-4xl font-semibold mt-6 mb-3 text-gray-300">
            {t("featuredVideos")}
          </h1>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded"></div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div
              key={video.id}
              className="bg-gray-300 rounded-lg shadow hover:shadow-lg transition p-3 flex flex-col"
            >
              <div className="aspect-video rounded overflow-hidden">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${getYoutubeIdFromUrl(
                    video.youtubeUrl
                  )}`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="mt-3">
                <p className="font-medium text-gray-800 mb-2">{video.title}</p>
                <a
                  href={video.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-white bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded transition"
                >
                  <i className="bi bi-youtube me-1"></i>
                  {t("watchOnYouTube")}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedVideos;
