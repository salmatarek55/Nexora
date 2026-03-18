import React from 'react'

export default function FormateDate(dateString) {
    const date = new Date(dateString);

    const datePart = date.toLocaleDateString("en-GB");
    const timePart = date.toLocaleTimeString("en-US",{
         hour: "numeric",
         minute: "2-digit",
    })
  return `${datePart} - ${timePart}`;
}
