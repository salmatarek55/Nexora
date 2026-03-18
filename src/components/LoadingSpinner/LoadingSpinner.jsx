import React from "react";
import { ThreeCircles } from "react-loader-spinner";

export default function LoadingSpinner() {
  return (
    <div className="flex min-h-screen items-center justify-center ">
      <ThreeCircles
        visible={true}
        height="100"
        width="100"
        color="#3E295B"
        ariaLabel="three-circles-loading"
        wrapperStyle={{}}
        wrapperClass=""
      />
    </div>
  );
}
