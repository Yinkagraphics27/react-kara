# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.









This error means that Vite can't find the file you're trying to import: ./pages/Jobsite. Here are a few things to check:
✅ Troubleshooting Steps
- Check the file path
- Make sure Jobsite.jsx (or .js, .tsx, etc.) actually exists in the src/pages directory.
- The path is relative to B2b.jsx, so if B2b.jsx is already in src/pages, then ./pages/Jobsite is incorrect — it should just be:
import Jobsite from "./Jobsite";
- Check the file extension
- If the file is named Jobsite.js or Jobsite.tsx, Vite should resolve it automatically, but double-check that the name matches exactly.
- Check for typos
- File names are case-sensitive on some systems. Make sure it's not jobSite.jsx or jobsite.jsx.
- Restart the dev server
- Sometimes Vite needs a restart to pick up new files:
npm run dev


Let me know what you find, and I can help you fix it step-by-step.


































 <div>
      <header className="py-5 px-5">
        {/* NAVBAR */}
        <nav className="flex items-center justify-between">
          <span className="text-brainwaveNavy text-[28px] font-Rubik font-bold">
            Brainwave.io
          </span>
          <ul className="flex gap-5 text-[15px] font-Montserrat font-semibold">
            <li>Demos</li>
            <li>Pages</li>
            <li>Support</li>
            <li>Contact</li>
            <button className="bg-brainwaveBlue font-Montserrat font-semibold text-white px-2 py-2 rounded">
              Get A Free Quote
            </button>
          </ul>
        </nav>

        <div className=" px-20 py-20 font-Montserrat font-bold">
          <h1 className=" text-[48px]">Make your business</h1>
          <h1 className="text-[48px]">powerful with Shade.</h1>
          <div className="py-3">
            <p>With lots of unique blocks, you can easily build</p>
            <p>a page without coding. Build your next</p>
            <p>consultancy website within few minutes.</p>
          </div>
          <button className="bg-brainwaveBlue font-Montserrat font-semibold  text-white px-4 py-2 rounded">
            Get A Free Quote
          </button>
          <p className="">Watch how we can help</p>
        </div>

        <div className="flex items-center justify-end ">
          <img src="./firstModel.png" alt="A female model on black" />
        </div>
        <button>
          Interested how our software works for you? Watch our 1 minute video
        </button>
      </header>
    </div>