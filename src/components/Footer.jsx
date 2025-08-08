import React from "react";
import { resourcesLinks } from "../constants";
import { platformLinks } from "../constants";
import { communityLinks } from "../constants";

export const Footer = () => {
  return (
    <footer className="mt-20 text-white 0 border-t border-neutral-600 py-10 ">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 ">
          {/* 1st */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {resourcesLinks.map((resource, index) => {
                return (
                  <li key={index}>
                    <a className="text-neutral-300 hover:text-white"  href={resource.href}>{resource.text} </a>
                  </li>
                );
              })}
            </ul>
          </div>
          {/* 2nd  */}
          <div>
            <h3 className="text-md font-semibold mb-4">Platform</h3>
            <ul className="space-y-2">
              {platformLinks.map((platform, index) => {
                return (
                  <li key={index}>
                    <a  className="text-neutral-300 hover:text-white" href={platform.href}>{platform.text}</a>
                  </li>
                );
              })}
            </ul>
          </div>
          {/* 3rd  */}
          <div>
            <h3 className="text-md font-semibold mb-4">Community</h3>
            <ul className="space-y-2">
              {communityLinks.map((community, index) => {
                return (
                  <li key={index}>
                    <a className="text-neutral-300 hover:text-white" href={community.href}>{community.text}</a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
    </footer>
  );
};
