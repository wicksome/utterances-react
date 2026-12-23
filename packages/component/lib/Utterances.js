import React, { useEffect } from "react";
import { css } from "@emotion/css";
import { jsxDEV as _jsxDEV } from "react/jsx-dev-runtime";
export default ({
  repo,
  issueTerm = "pathname",
  label = "",
  theme = "github-light",
  crossorigin = "anonymous",
  async = true,
  style = ""
}) => {
  const rootElm = /*#__PURE__*/React.createRef();
  useEffect(() => {
    // Ensure script is loaded with the correct params by removing cached element
    while (rootElm.current.firstChild) {
      rootElm.current.removeChild(rootElm.current.firstChild);
    }
    const utterances = document.createElement("script");

    // set config to of script element
    Object.entries({
      src: "https://utteranc.es/client.js",
      repo,
      "issue-term": issueTerm,
      label,
      theme,
      crossorigin,
      async
    }).forEach(([key, value]) => {
      utterances.setAttribute(key, value);
    });
    // attach script element
    rootElm.current.appendChild(utterances);
  }, []);
  return /*#__PURE__*/_jsxDEV("div", {
    id: "utterances_container",
    ref: rootElm,
    className: css`
        ${style}
      `
  }, void 0, false);
};