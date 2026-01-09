import React from "react";

const PageNotFound = () => {
  return (
    <section class="flex flex-col justify-center px-2 mt-5">
      <div class="flex flex-col items-center py-4">
        <h2 class="text-7xl text-slate-800 dark:text-slate-50 font-medium">
          You seem to be Lost!
        </h2>
        <p class="text-3xl text-slate-800 dark:text-slate-50">
          {" "}
          404 - Page Not Found
        </p>
        <div class="max-w-lg mt-14">
          <img
            class="rounded"
            
            alt="Not Found"
          />
        </div>
      </div>
      <div class="flex justify-center py-4">
        <a
          class="inline-flex items-center px-5 py-2 text-sm font-medium text-center text-white bg-primary-800 rounded-lg hover:bg-primary-1000 focus:outline-none dark:bg-primary-800 dark:hover:bg-primary-1000"
          href="/"
        >
          Back To Home!
        </a>
      </div>
    </section>
  );
};

export default PageNotFound;
