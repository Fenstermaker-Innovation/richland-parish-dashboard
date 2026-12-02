import { useEffect, useRef } from "react"
import WebMap from "@arcgis/core/WebMap.js"
import MapView from "@arcgis/core/views/MapView.js"
import Legend from "@arcgis/core/widgets/Legend.js"
import Expand from "@arcgis/core/widgets/Expand.js"
import Home from "@arcgis/core/widgets/Home.js"
import "@arcgis/core/assets/esri/themes/light/main.css"

export default function CommunityFeedbackMap() {
  const mapRef = useRef(null)

  useEffect(() => {
    const webmap = new WebMap({
      portalItem: {
        id: "e3a09b1002534a2295cd763b9a75c9c3"
      }
    })

    const view = new MapView({
      container: mapRef.current,
      map: webmap
    })

    const legend = new Legend({
      view: view
    })

    const legendExpand = new Expand({
      view: view,
      content: legend,
      expanded: false,
      expandTooltip: "Show legend"
    })

    view.ui.add(legendExpand, "top-right")

    const home = new Home({
      view: view
    })

    view.ui.add(home, "top-left")

    return () => {
      view.destroy()
    }
  }, [])

  return (
    <div
      ref={mapRef}
      className="w-full h-[500px] lg:h-[650px]"
      aria-label="Richland Parish Community Feedback Map"
    />
  )
}
