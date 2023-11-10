import React, { useEffect, useState } from "react";
import RoundTemplateSelecter from "./RoundTemplateSelecter";
import { useDispatch } from "react-redux";
import { getTemplateList } from "../../../store/slices/eventsSlice";
import RoundTemplateList from "./RoundTemplateList";

function RoundTemplates() {
  const dispatch = useDispatch();

  const [selectedTemplateId, setSelectedTemplateId] = useState<any>(null);
  useEffect(() => {
    dispatch(getTemplateList({}) as any);
  }, []);

  return (
    <div>
      <RoundTemplateSelecter setSelectedTemplateId={setSelectedTemplateId} />
      <RoundTemplateList selectedTemplateId={selectedTemplateId} />
    </div>
  );
}

export default RoundTemplates;
