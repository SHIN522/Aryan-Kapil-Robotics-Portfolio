window.ROBOTICS_PROJECTS = [
  {
    "id": "chitti",
    "title": "Chitti",
    "category": "Human–robot interaction",
    "summary": "A webcam turns hand gestures into the joint movements of a simulated robotic hand.",
    "intro": "I built Chitti to see how closely a simulated arm could follow a person’s hand movements using one webcam. The current prototype maps independent finger flexion, wrist roll and elbow bend to 17 joints in CoppeliaSim.",
    "body": [
      ["From landmarks to joint motion", "MediaPipe estimates finger, wrist, elbow and shoulder positions. My initial Python controller turned those landmarks into joint targets. Later stages added neutral-pose calibration, smoothing and a local Lua receiver. When the hand is occluded, its joints hold while the visible elbow can keep tracking."],
      ["What I tested", "The webcam demo shows a hand and its simulated counterpart moving together. The repository also includes a camera-free fixture that checks both arms’ joint readback for pinch, release, wrist roll, elbow motion, isolated finger flexion and tracking loss."],
      ["Recorded EEG experiment", "A separate benchmark used four motor-imagery cues to select Open, Close, Pinch and Point. It reached 62.4% balanced accuracy across 2,368 held-out trials. At a 0.90 score threshold it issued 529 commands, of which 488 were correct. Physical actuation and live EEG control remain future work."],
      ["Arm design credits", "The original simulated assembly drew on Mahdi Elsayed Hussein’s myoelectric arm and TheForgotenSoul’s printable adaptation. I reconstructed the joint frames for simulation and developed later stages with assistance. The public demo includes a simplified 17-joint arm."]
    ],
    "stack": [
      "Python",
      "MediaPipe",
      "CoppeliaSim"
    ],
    "cover": "media/chitti-cover.webp",
    "images": [
      {
        "src": "media/chitti-supplied-2.webp",
        "alt": "An open robotic hand in the CoppeliaSim scene editor",
        "caption": "The hand model in CoppeliaSim.",
        "width": 1800,
        "height": 962
      },
      {
        "src": "media/chitti-supplied-1.webp",
        "alt": "Aryan raises two fingers in a webcam preview beside the simulated hand",
        "caption": "Two raised fingers drive a matching simulated pose.",
        "width": 1800,
        "height": 958
      },
      {
        "src": "media/chitti-supplied-3.webp",
        "alt": "A second webcam gesture beside the resulting pose of the robotic hand",
        "caption": "A second hand pose in the same camera-driven scene.",
        "width": 1800,
        "height": 962
      }
    ],
    "links": [
      {"label": "View project repository", "href": "https://github.com/SHIN522/Chitti"},
      {"label": "Read the EEG benchmark", "href": "https://github.com/SHIN522/Chitti/tree/main/eeg"}
    ]
  },
  {
    "id": "syringetwin",
    "title": "SyringeTwin",
    "pageTitle": "Syringe Twin",
    "category": "Industrial automation",
    "summary": "A six-station digital twin traces how press wear affects part quality and assembly-line output.",
    "intro": "Our team built a digital twin of a smart syringe assembly cell to study what happens when press wear starts affecting quality. The simulator follows individual parts so a fault can be traced from the press to its effect on the rest of the line.",
    "body": [
      ["One engine owns the clock", "Ten pallets move through printing, pressing, capping, inspection and packing across six stations. A Python process model advances the cell in 0.1-second steps and records each part’s history. CoppeliaSim animates the published state, and the OPC UA interface makes it available to other clients."],
      ["Supervisory control and validation", "OpenPLC supervises run conditions, emergency-stop recovery, press-force checks and counters over Modbus TCP. Our report documents 36 automated checks and 13 OpenPLC runtime acceptance cases. A press overload demonstrated how one station can block work upstream and starve stations downstream."],
      ["Comparing maintenance decisions", "The what-if tool copies a running simulation so maintenance strategies can start from the same state. In five matched one-hour runs, average good output was 217 units per hour when continuing with a worn tool, 234 after immediate replacement and 337 with condition-based replacement. The wear and quality models still need calibration against a physical cell."]
    ],
    "stack": [
      "Python",
      "CoppeliaSim",
      "OpenPLC",
      "Modbus TCP",
      "OPC UA"
    ],
    "cover": "media/syringetwin-cover.webp",
    "images": [
      {
        "src": "media/syringe-supplied-3.webp",
        "alt": "A simulated conveyor carries pallets between green assembly stations",
        "caption": "The six-station assembly cell in CoppeliaSim.",
        "width": 1572,
        "height": 723
      },
      {
        "src": "media/syringe-supplied-1.webp",
        "alt": "Overview rendering of the full SyringeTwin assembly line",
        "caption": "A single conveyor connects the whole cell.",
        "width": 1701,
        "height": 717
      },
      {
        "src": "media/syringe-supplied-4.webp",
        "alt": "Cycle times for six stations with the S2 press highlighted",
        "caption": "Station 2 sets the pace in the baseline simulation.",
        "width": 1522,
        "height": 817
      },
      {
        "src": "media/syringe-supplied-5.webp",
        "alt": "Diagram of the Python engine and its connections to OpenPLC and the visualizer",
        "caption": "The Python engine sequences the stations and publishes their state.",
        "width": 1465,
        "height": 755
      },
      {
        "src": "media/syringe-supplied-2.webp",
        "alt": "Rendering of syringe parts beside the question about press wear and quality",
        "caption": "Press wear is the starting point for the maintenance experiments.",
        "width": 1690,
        "height": 820
      }
    ],
    "links": [
      {
        "label": "View project repository",
        "href": "https://github.com/SHIN522/syringe-twin"
      }
    ]
  },
  {
    "id": "csi-sense",
    "title": "CSI Sense",
    "category": "Wireless sensing",
    "summary": "Two ESP32 receivers capture changes in Wi-Fi signals for experiments in indoor presence sensing.",
    "intro": "Our team built a local testbed for studying how a person changes the Wi-Fi signals in a room. Two physical ESP32 receivers streamed channel measurements to a laptop, where we could inspect the signals and record sessions for later analysis.",
    "body": [
      ["From Wi-Fi packets to recordings", "The receivers sent Channel State Information (CSI) and received signal strength (RSSI) over UDP. The laptop validated and displayed incoming measurements and saved packet streams for analysis. This provided a way to compare signal changes without collecting camera footage."],
      ["What the classifier measured", "We evaluated a five-class CNN on generated sessions. It classified 496 of 500 held-out synthetic sessions correctly. The report also records 49 passing software tests and a two-node hardware acquisition check."],
      ["Testing in real rooms", "The next experiment needs labelled recordings from different rooms to measure how well the model transfers. Reliable physical presence classification and localization remain open."]
    ],
    "stack": [
      "ESP32",
      "Python",
      "Wi-Fi CSI",
      "UDP",
      "CNN"
    ],
    "cover": "media/csi-sense-cover.webp",
    "images": [
      {
        "src": "media/csi-signals.webp",
        "alt": "Illustrative traces for an empty room and a person sitting or walking",
        "caption": "Illustrative Wi-Fi signal changes across three proposed room conditions.",
        "width": 1320,
        "height": 934
      },
      {
        "src": "media/csi-sense-3.webp",
        "alt": "A router and two ESP32 receivers send measurements to a laptop",
        "caption": "The physical prototype collects wireless measurements on a laptop.",
        "width": 1540,
        "height": 777
      },
      {
        "src": "media/csi-sense-6.webp",
        "alt": "The Live Presence Studio interface waiting for hardware packets",
        "caption": "The hardware interface supports calibration and packet recording.",
        "width": 1482,
        "height": 675
      },
      {
        "src": "media/csi-sense-5.webp",
        "alt": "A simulated room with virtual receivers and a movable person",
        "caption": "The simulator provides a separate environment for synthetic experiments.",
        "width": 1527,
        "height": 767
      },
      {
        "src": "media/csi-sense-2.webp",
        "alt": "A comparison of the original plan and the implemented two-board setup",
        "caption": "The implemented prototype uses two receivers and a laptop.",
        "width": 1722,
        "height": 787
      },
      {
        "src": "media/csi-sense-4.webp",
        "alt": "A parts inventory with two ESP32 boards, a router, a laptop and cables",
        "caption": "The sensing setup runs on low-cost hardware.",
        "width": 1555,
        "height": 733
      },
      {
        "src": "media/csi-sense-1.webp",
        "alt": "An experiment poster showing packet transmission, signal changes and presence labels",
        "caption": "The original study design, from Wi-Fi packets to presence labels.",
        "width": 1500,
        "height": 1061
      },
      {
        "src": "media/csi-sense-7.webp",
        "alt": "Completed milestones and next steps for physical testing",
        "caption": "The next experiment calls for labelled measurements in real rooms.",
        "width": 1488,
        "height": 711
      }
    ],
    "links": [
      {"label": "View project write-up", "href": "https://aryankapil.netlify.app/work/csi-sense"}
    ]
  },
  {
    "id": "ground-hazard",
    "title": "Ground-Hazard Detection",
    "pageTitle": "Assistive Ground-Hazard Detection",
    "category": "Computer vision",
    "summary": "A road-damage detector turns cracks and potholes in video into directional text alerts.",
    "intro": "Our team prototyped an assistive vision system that turns detected cracks and potholes on Indian roads into left, centre or right text alerts. We used example footage to see where the messages could help and where the detector would miss a defect or raise a false alert.",
    "body": [
      ["From bounding box to alert", "YOLO11n predicts four road-damage classes. OpenCV divides the frame into three zones and overlays a message showing the damage class, its direction and a rule-based severity estimate."],
      ["Training and failure cases", "We trained on RDD2022-India for 80 epochs and recorded a validation mAP@50 of 0.285. The chosen operating point missed every transverse crack in the validation set. In examples, a shadow triggered a false alert and a visible defect passed without one."],
      ["Next evaluation", "The next step is to collect pedestrian-view footage and measure how early the system detects hazards, how often it misses them and whether the messages remain understandable while walking."]
    ],
    "stack": [
      "Python",
      "YOLO11n",
      "OpenCV",
      "RDD2022"
    ],
    "cover": "media/ground-hazard-cover.webp",
    "images": [
      {
        "src": "media/ground-frames.webp",
        "alt": "Two frames of a road video show a green crack detection in the right-hand zone",
        "caption": "An alligator crack receives a right-zone alert in two example frames.",
        "width": 1560,
        "height": 877
      },
      {
        "src": "media/ground-hazard-1.webp",
        "alt": "A road frame, zone diagram and example crack label arranged in sequence",
        "caption": "From a video frame to a class label, position and severity.",
        "width": 1175,
        "height": 832
      },
      {
        "src": "media/ground-hazard-2.webp",
        "alt": "Bar chart of training labels and counts for the RDD2022-India splits",
        "caption": "The dataset contains four road-damage classes with uneven representation.",
        "width": 1800,
        "height": 1012
      },
      {
        "src": "media/ground-hazard-3.webp",
        "alt": "Training slide listing epochs, classes, resolution and elapsed GPU time",
        "caption": "The training run used 640-pixel inputs over 80 epochs.",
        "width": 1800,
        "height": 1012
      },
      {
        "src": "media/ground-hazard-4.webp",
        "alt": "Line chart of validation average precision during training",
        "caption": "Validation mAP@50 reached 0.285.",
        "width": 1800,
        "height": 1012
      },
      {
        "src": "media/ground-hazard-5.webp",
        "alt": "Class-wise precision and recall chart for the selected checkpoint",
        "caption": "Performance varies across the four road-damage classes.",
        "width": 1800,
        "height": 1012
      },
      {
        "src": "media/ground-hazard-6.webp",
        "alt": "A table of class metrics with a note about missed hazards",
        "caption": "The reported operating point missed all validation transverse cracks.",
        "width": 1800,
        "height": 1012
      },
      {
        "src": "media/ground-hazard-7.webp",
        "alt": "Proposed improvements to pedestrian-view evidence, geometry and alert testing",
        "caption": "Pedestrian-view testing and alert evaluation are open questions.",
        "width": 1800,
        "height": 1012
      }
    ],
    "links": [
      {"label": "View project write-up", "href": "https://aryankapil.netlify.app/work/ground-hazard-detection"}
    ]
  },
  {
    "id": "smart-bus",
    "title": "Smart Bus Fleet Monitoring",
    "category": "FICC Cloud Computing · Microsoft Azure",
    "summary": "Three virtual buses stream speed, energy and temperature to an Azure-backed monitoring dashboard.",
    "intro": "For our FICC Cloud Computing project, we built and demonstrated a Microsoft Azure pipeline that takes readings from three virtual buses, assigns alerts and shows the latest fleet telemetry in a browser.",
    "body": [
      ["From simulated buses to Azure", "A Python simulator generated timestamped speed, remaining energy and operating temperature every five seconds. An HTTP-triggered Azure Function evaluated each reading, attached its status and alerts, and wrote the result to the BusReadings table in Azure Table Storage."],
      ["What the dashboard showed", "The Azure-hosted frontend fetched the latest 50 readings through a separate Azure Functions endpoint. It displayed the measurements, active alerts and Normal, Warning or Critical status. The project report captured 1,142 stored readings and a dashboard window with 18 normal, 16 warning and 16 critical records."],
      ["Try the browser demo", "The interactive demo simulates three buses in your browser. Switch to overspeed, low energy, high temperature or combined alerts to see the dashboard respond, then filter the latest readings or export them to CSV."],
      ["Project scope and team", "We demonstrated the full pipeline using simulated telemetry. Physical sensors, GPS, route analytics and authenticated operator access were identified as next steps. I worked with Prateek Singh and Yatharth Kaul under the guidance of Manoj Shukla at Symbiosis Institute of Technology."]
    ],
    "stack": [
      "Python",
      "Azure Functions",
      "Azure Table Storage",
      "Azure Storage Static Website",
      "JavaScript"
    ],
    "cover": "media/smart-bus-cover.webp",
    "images": [
      {
        "src": "media/smart-bus-architecture.webp",
        "alt": "An architecture diagram connecting the Python bus simulator, Azure Functions, Azure Table Storage and the web dashboard",
        "caption": "Project presentation. Two Azure Functions routes connect telemetry ingestion and dashboard retrieval through Table Storage.",
        "width": 1440,
        "height": 810
      },
      {
        "src": "media/smart-bus-alerts.webp",
        "alt": "Three cards explain normal, warning and critical fleet statuses",
        "caption": "Project presentation. Active threshold alerts determine the status of each reading.",
        "width": 1440,
        "height": 810
      },
      {
        "src": "media/smart-bus-validation.webp",
        "alt": "The presentation lists checks for telemetry generation, cloud persistence, dashboard retrieval and alert visibility",
        "caption": "Project presentation. The team checked each step from generated telemetry to displayed alerts.",
        "width": 1440,
        "height": 810
      }
    ],
    "links": [
      {"label": "Open the interactive dashboard", "href": "demos/smart-bus/index.html"}
    ]
  }
];
