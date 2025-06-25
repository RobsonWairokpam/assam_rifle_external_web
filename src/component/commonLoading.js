const LoadingScreen = () => (
  //   <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
  //     {/* <img
  //       src="/docs/compressedimages/184.png" // replace with your image path
  //       alt="Loading..."
  //       className="w-32 h-32 animate-slideInZoom"
  //     /> */}
  //     {/* <img
  //       src="/docs/compressedimages/184.png" // your image path here
  //       alt="Loading..."
  //       className="w-32 h-32 animate-slideInZoomFlip"
  //     /> */}
  //     <img
  //       src="/docs/compressedimages/184.png"
  //       alt="Loading..."
  //       className="w-32 h-32 animate-slideInRotate"
  //     />
  //   </div>

  <div className="fixed inset-0 flex items-center justify-center bg-gray-900 z-50 perspective-[1000px] bg-[url('/images/darkBg.jpg')] bg-no-repeat bg-center bg-[length:100%_100%] ">
    <img
      src="/docs/compressedimages/184.webp"
      alt="Loading..."
      className="sm:w-50 sm:h-48 md:w-68 md:h-64 animate-rotateYFlipIn"
      style={{ transformStyle: "preserve-3d" }}
    />
  </div>
);

export default LoadingScreen;
