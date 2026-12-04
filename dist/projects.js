window.ROBOTICS_PROJECTS = [
  {
    "id": "chitti",
    "title": "Chitti",
    "category": "Human–robot interaction",
    "summary": "A webcam turns hand gestures into the joint movements of a simulated robotic hand.",
    "body": [
      "I started Chitti by mapping hand landmarks from a webcam to joint commands in CoppeliaSim. Raising two fingers or opening my palm changes the pose of the simulated hand. The controller also handles pinching, wrist rotation and elbow flexion.",
      "I developed later stages with assistance and explored recorded EEG signals offline. The gallery shows the camera-driven simulation."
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
    "links": []
  },
  {
    "id": "syringetwin",
    "title": "SyringeTwin",
    "category": "Industrial automation",
    "summary": "A six-station digital twin traces how press wear affects part quality and assembly-line output.",
    "body": [
      "Our team modelled ten pallets moving through printing, pressing, capping, inspection and packing. A Python engine advances the line in 0.1-second steps and records each part’s history. OpenPLC handles supervisory control over Modbus TCP.",
      "Copies of the running simulation let us compare maintenance decisions under the same starting conditions. Our project report documents 36 automated checks and 13 OpenPLC runtime acceptance cases. The wear and quality models are simulation assumptions."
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
        "label": "View source on GitHub",
        "href": "https://github.com/SHIN522/syringe-twin"
      }
    ]
  },
  {
    "id": "csi-sense",
    "title": "CSI Sense",
    "category": "Wireless sensing",
    "summary": "Two ESP32 receivers capture changes in Wi-Fi signals for experiments in indoor presence sensing.",
    "body": [
      "Our team streamed Wi-Fi channel state information and signal strength from two ESP32 receivers to a laptop over UDP. The local interface records packets and lets us inspect changes in the wireless channel.",
      "In a separate synthetic experiment, a five-class CNN correctly classified 496 of 500 held-out generated sessions. Our project report also documents 49 passing software tests. Evaluating presence sensing in real rooms requires labelled recordings."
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
    "links": []
  },
  {
    "id": "ground-hazard",
    "title": "Ground-Hazard Detection",
    "category": "Computer vision",
    "summary": "A road-damage detector turns cracks and potholes in video into directional text alerts.",
    "body": [
      "Our team paired a YOLO11n detector with OpenCV to flag four kinds of road damage. For each detection, the prototype assigns a left, centre or right zone and overlays a rule-based severity message on the video frame.",
      "Our project report records a validation mAP@50 of 0.285 after 80 training epochs on RDD2022-India. A shadow triggered a false alert and a visible defect went undetected in example footage. Pedestrian-view evaluation remains open."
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
    "links": []
  }
];
