import axios from "axios";
import { getPage } from "./pages";
import { CRM_LEAD_API_URL } from "../utils/const";

export const getContactPage = () => getPage("contact");

export const submitLeadQuery = (data) =>
  axios.post(CRM_LEAD_API_URL, data, {
    headers: {
      "Content-Type": "application/json",
    },
  });
