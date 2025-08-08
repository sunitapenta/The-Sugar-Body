'use client';
import React from "react";
import { useRef } from "react";



const data = [
    {
      title: "The Mouth",
      description:
        "The potential issues from added sugars start in your mouth. Certain bacteria break sugars down and produce acids, which can erode your tooth enamel.",
    },
    {
      title: "The Gut",
      description:
        "In the small intestine, sugars are broken down into glucose and fructose.",
    },
    {
        title: "The Brain",
        description: "Glucose fuels the brain, but sugar spikes and crashes can leave you tired and craving more."
    }
  ];


  export default function InfoList() {
    const listing = useRef(null);
    return(
        <>
            <ul ref={listing}>
                {data.map((item, index) => (
                    <li key={index}>
                        <span className="title">{item.title}</span>
                        <span>{item.description}</span>
                    </li>

                ))}
               
            </ul>
            <style>
                {`
                    ul{padding:20px 40px}
                    ul li{padding-bottom:40px}
                    .title{font-size:30px;color:#000;display:block;padding-bottom:20px}
                    span{color:#000;font-size:14px;line-height:20px;display:block}
                `}
            </style>
        </>
    );
};