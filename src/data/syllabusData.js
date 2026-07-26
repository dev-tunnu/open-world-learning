// Comprehensive Knowledge Database for 6th Semester
// Maps Subjects (Zones) -> 5 Units -> Topics, Definitions, Interactive Graphs, Real-world Uses, PYQ Patterns & Study Paths

export const SYLLABUS_DATA = [
  {
    id: "cn",
    title: "Computer Networks (CN)",
    code: "CS-602",
    color: "#06b6d4",
    accentBadge: "badge-cyan",
    position: [0, 0, -35], // 3D World coordinates for this Zone
    description: "Connects the world through protocols, layering concepts, TCP/IP, and high-speed data transmission.",
    units: [
      {
        unitNumber: 1,
        title: "Introduction & Layered Architecture",
        definition: "Computer Networks are interconnected collections of autonomous computers sharing resources and services. Layered architecture (OSI & TCP/IP) divides network communication into modular abstraction layers.",
        coreExplanation: "The OSI Reference Model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application. The TCP/IP model condenses this into 4 practical layers: Network Interface, Internet, Transport, and Application. Every layer provides clear Service Primitives (Listen, Connect, Receive, Send, Disconnect) to the layer above while hiding lower-level implementation details.",
        realWorldUses: "Used by every internet router, fiber-optic undersea cable backbone, and 5G cell tower to establish standardized global communication across heterogeneous hardware.",
        pyqPattern: {
          weightage: "18-20 Marks (Guaranteed Long Question)",
          frequentQuestions: [
            "Explain OSI reference model and compare it with TCP/IP model (10 Marks, Dec 2024 & Jun 2025)",
            "Explain service primitives and connection-oriented vs connectionless services (7 Marks)",
            "Define physical layer modulations and data rate calculation (Shannon/Nyquist theorem)"
          ],
          studyPath: "Memorize the 7 OSI layers and their exact responsibilities. Practice drawing the OSI vs TCP/IP comparison diagram cleanly. Understand connectionless (UDP-style) vs connection-oriented (TCP-style) service primitives."
        },
        topics: [
          {
            id: "cn-u1-t1",
            title: "OSI Reference 7-Layer Model vs TCP/IP 4-Layer Architecture",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "3 times in 2024 & 2025 papers",
            depthLevel: "Deep Comparison & Block Diagram Required",
            relatedTopics: ["Encapsulation & Headers", "Layer Responsibilities", "Protocol Data Units (PDUs)"],
            summary: "Comparative analysis of the 7-layer OSI model against the practical 4-layer TCP/IP suite. Focuses on the exact responsibilities of Session and Presentation layers in OSI that are folded into Application in TCP/IP.",
            keyFormulasOrPoints: [
              "OSI 7 Layers: Physical, Data Link, Network, Transport, Session, Presentation, Application",
              "TCP/IP 4 Layers: Link (MAC+PHY), Internet (IP), Transport (TCP/UDP), Application",
              "PDU names: Bits (Layer 1) -> Frames (Layer 2) -> Packets (Layer 3) -> Segments (Layer 4) -> Data (Layers 5-7)"
            ]
          },
          {
            id: "cn-u1-t2",
            title: "Network Service Primitives & Connection Types",
            necessity: "High Priority ⭐⭐",
            pyqCount: "2 times in 2024 papers",
            depthLevel: "Theory Definition & State Flowchart",
            relatedTopics: ["LISTEN, CONNECT, SEND, RECEIVE, DISCONNECT", "Socket Programming Basics"],
            summary: "Service primitives define how upper layers invoke operations on lower layers. Connection-oriented services establish virtual circuits (like TCP telephone calls), while connectionless services send datagrams independently (like UDP postal letters).",
            keyFormulasOrPoints: [
              "5 Core Primitives: LISTEN (block waiting for connection), CONNECT (request establishment), SEND, RECEIVE, DISCONNECT",
              "Connection-Oriented: Guaranteed order, error checking, reliable handshake before data transfer",
              "Connectionless: Low overhead, zero setup delay, no delivery guarantee (best effort)"
            ]
          },
          {
            id: "cn-u1-t3",
            title: "Physical Layer Channel Capacity (Nyquist & Shannon Theorems)",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in Dec 2024 & Jun 2025",
            depthLevel: "Numerical Practice & Formula Derivation",
            relatedTopics: ["Bandwidth vs Data Rate", "Signal-to-Noise Ratio (SNR)", "Modulation Techniques"],
            summary: "Mathematical limits of data transmission across noiseless (Nyquist) and noisy (Shannon) communication channels.",
            keyFormulasOrPoints: [
              "Nyquist Noiseless Formula: Max Data Rate = 2 * Bandwidth * log2(L) bps, where L is signal voltage levels",
              "Shannon Noisy Formula: Capacity C = Bandwidth * log2(1 + SNR) bps, where SNR is signal-to-noise ratio in linear power",
              "Convert dB to linear: SNR(dB) = 10 * log10(SNR_linear) -> 30 dB = 1000 linear ratio"
            ]
          }
        ],
        graphData: {
          title: "Bandwidth vs Maximum Data Rate (Nyquist & Shannon Capacity)",
          type: "line",
          labels: ["1 kHz", "2 kHz", "4 kHz", "8 kHz", "16 kHz", "32 kHz"],
          datasets: [
            {
              label: "Noiseless Channel (Nyquist 4-level)",
              data: [4, 8, 16, 32, 64, 128],
              borderColor: "#06b6d4",
              backgroundColor: "rgba(6, 182, 212, 0.15)",
              tension: 0.3
            },
            {
              label: "Noisy Channel (Shannon SNR 30dB)",
              data: [3.3, 6.6, 13.3, 26.6, 53.2, 106.4],
              borderColor: "#a855f7",
              backgroundColor: "rgba(168, 85, 247, 0.15)",
              tension: 0.3
            }
          ]
        }
      },
      {
        unitNumber: 2,
        title: "Data Link Layer & Sliding Window Protocols",
        definition: "The Data Link Layer transforms raw physical transmission into error-free frames between adjacent nodes using framing, flow control, and error detection protocols.",
        coreExplanation: "Flow control prevents a fast sender from overwhelming a slow receiver. Sliding Window protocols (Go-Back-N and Selective Repeat) allow multiple frames to be in transit simultaneously. In Go-Back-N, if frame N is damaged or lost, the receiver discards all subsequent frames and the sender retransmits window frames starting from N. In Selective Repeat, only specific lost/corrupted frames are retransmitted, requiring buffer memory at the receiver.",
        realWorldUses: "Ethernet switches (IEEE 802.3), Wi-Fi MAC layer acknowledgment, and ARQ (Automatic Repeat Request) protocols over satellite links.",
        pyqPattern: {
          weightage: "20 Marks (High Numerical Weightage)",
          frequentQuestions: [
            "Explain Go-Back-N and Selective Repeat sliding window protocols with timing diagrams (10 Marks, May 2024)",
            "Derive efficiency of Stop-and-Wait vs Sliding window ARQ (7 Marks)",
            "Explain Petri net verification models and ARP/RARP mechanism (7 Marks)"
          ],
          studyPath: "Focus heavily on numerical problems calculating Utilization (Efficiency) = N / (1 + 2a) where a = Propagation Delay / Transmission Delay. Practice tracing Go-Back-N frame loss timelines."
        },
        topics: [
          {
            id: "cn-u2-t1",
            title: "Sliding Window ARQ: Go-Back-N vs Selective Repeat",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "4 times across 2024 & 2025",
            depthLevel: "Timing Diagram + Numerical Utilization Derivation",
            relatedTopics: ["Stop-and-Wait ARQ", "Window Size Constraints", "Retransmission Timers"],
            summary: "Go-Back-N uses sender window size N and receiver window size 1 (cumulative ACKs). If frame N is lost, all N, N+1, N+2 frames are retransmitted. Selective Repeat uses window size N/2 for both sender and receiver with individual ACKs, retransmitting only the exact corrupted frame.",
            keyFormulasOrPoints: [
              "Link Efficiency / Utilization (U) = N / (1 + 2a), where a = Propagation Time / Transmission Time",
              "Propagation Time (Tp) = Distance / Speed of Light in medium",
              "Transmission Time (Tt) = Frame Size (bits) / Bandwidth (bps)",
              "Max Window Size for Go-Back-N with m-bit sequence number: N = 2^m - 1. For Selective Repeat: N = 2^(m-1)"
            ]
          },
          {
            id: "cn-u2-t2",
            title: "Framing Techniques & Error Detection (CRC & Hamming Code)",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Dec 2024",
            depthLevel: "Binary Polynomial Division & Parity Check",
            relatedTopics: ["Bit Stuffing", "Byte Stuffing", "Checksum Computation"],
            summary: "CRC (Cyclic Redundancy Check) treats bit strings as polynomials and divides by a generator polynomial G(x) to append remainder bits. Hamming codes detect and correct single-bit errors using parity bit positioning at powers of 2.",
            keyFormulasOrPoints: [
              "CRC Generator Polynomial degree r requires appending r zeros to data before division using XOR",
              "Hamming Code relation between data bits d and parity bits p: 2^p >= d + p + 1"
            ]
          },
          {
            id: "cn-u2-t3",
            title: "Address Resolution Protocol (ARP) & RARP Mechanics",
            necessity: "Concept Builder ⭐",
            pyqCount: "1 time in May 2024",
            depthLevel: "Protocol Flow Overview",
            relatedTopics: ["MAC Addressing vs IP Addressing", "Broadcast vs Unicast Frames"],
            summary: "ARP maps logical 32-bit IPv4 addresses to physical 48-bit MAC addresses across local subnets using broadcast requests (`Who has IP X?`) and unicast replies (`I have IP X at MAC Y`). RARP works in reverse for diskless workstations.",
            keyFormulasOrPoints: [
              "ARP Request is Broadcast (MAC: FF:FF:FF:FF:FF:FF); ARP Reply is Unicast to sender MAC",
              "ARP Cache table stores IP-to-MAC mappings with dynamic TTL expiration to prevent stale routes"
            ]
          }
        ],
        graphData: {
          title: "Channel Efficiency vs Window Size (Sliding Window ARQ)",
          type: "bar",
          labels: ["Window Size N=1 (Stop & Wait)", "Window Size N=3", "Window Size N=7", "Window Size N=15 (Optimal)"],
          datasets: [
            {
              label: "Link Utilization Efficiency (%) for High Propagation Delay (a=5)",
              data: [9.1, 27.3, 63.6, 99.9],
              backgroundColor: ["#f43f5e", "#f59e0b", "#34d399", "#06b6d4"]
            }
          ]
        }
      },
      {
        unitNumber: 3,
        title: "MAC Sublayer & Random Access Protocols",
        definition: "Medium Access Control (MAC) governs how multiple competing devices share a single common broadcast channel without creating continuous collisions.",
        coreExplanation: "Pure ALOHA allows nodes to transmit anytime, leading to collisions and a maximum throughput of 1/(2e) ≈ 18.4%. Slotted ALOHA synchronizes transmissions into discrete time slots, doubling efficiency to 1/e ≈ 36.8%. CSMA/CD (Carrier Sense Multiple Access with Collision Detection) is used in wired Ethernet where stations listen before talking and immediately abort upon detecting a collision using Binary Exponential Backoff.",
        realWorldUses: "CSMA/CA (Collision Avoidance with RTS/CTS) is the foundation of every Wi-Fi network (802.11) right now, while CSMA/CD powered all classic Ethernet networks.",
        pyqPattern: {
          weightage: "16-18 Marks",
          frequentQuestions: [
            "Explain Pure ALOHA and Slotted ALOHA and derive their maximum throughput (10 Marks, Dec 2024)",
            "Explain Binary Exponential Back-off (BEB) algorithm and CSMA/CD protocol (7 Marks)",
            "Compare CSMA/CD vs CSMA/CA and IEEE 802.11 Wi-Fi standards (7 Marks)"
          ],
          studyPath: "Memorize the derivation S = G * e^(-2G) for Pure ALOHA and S = G * e^(-G) for Slotted ALOHA. Step through the exact flowchart of the Binary Exponential Backoff algorithm."
        },
        topics: [
          {
            id: "cn-u3-t1",
            title: "Pure ALOHA vs Slotted ALOHA Throughput Derivations",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "3 times in 2024-2025",
            depthLevel: "Full Mathematical Derivation Required",
            relatedTopics: ["Vulnerable Period", "Poisson Packet Arrival", "Collision Probability"],
            summary: "Pure ALOHA allows frames to transmit instantly at random, resulting in a vulnerable period of 2 * Frame Duration. Slotted ALOHA forces stations to wait until slot boundaries, cutting the vulnerable period in half to 1 * Frame Duration.",
            keyFormulasOrPoints: [
              "Pure ALOHA Vulnerable Time = 2 * Tf. Throughput S = G * e^(-2G). Maximum efficiency is 1/(2e) = 18.4% at G = 0.5",
              "Slotted ALOHA Vulnerable Time = 1 * Tf. Throughput S = G * e^(-G). Maximum efficiency is 1/e = 36.8% at G = 1.0"
            ]
          },
          {
            id: "cn-u3-t2",
            title: "CSMA/CD & Binary Exponential Backoff Algorithm",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in May 2024 & Jun 2025",
            depthLevel: "Algorithm Flowchart & Minimum Frame Size Numerical",
            relatedTopics: ["Jam Signal", "Carrier Sensing", "Collision Domain"],
            summary: "In CSMA/CD, stations listen to carrier before transmitting. If a collision is sensed during transmission, stations abort, send a 32-bit jam signal, and choose a random backoff slot K from [0, 2^n - 1] where n is the number of collisions.",
            keyFormulasOrPoints: [
              "Minimum Frame Size constraint: Frame Size (bits) >= 2 * Propagation Delay * Bandwidth (2 * Tp * Bandwidth)",
              "Binary Exponential Backoff: After n collisions, choose random slot K in range [0, 2^min(n, 10) - 1]. Max retry limit is 16."
            ]
          },
          {
            id: "cn-u3-t3",
            title: "IEEE 802.11 Wi-Fi & CSMA/CA (RTS/CTS Handshake)",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Dec 2024",
            depthLevel: "Hidden Terminal Problem Analysis",
            relatedTopics: ["Hidden/Exposed Station Problem", "NAV (Network Allocation Vector)", "DCF Interframe Spacing"],
            summary: "Wireless stations cannot detect collisions while transmitting due to signal attenuation. CSMA/CA uses explicit collision avoidance via RTS (Request to Send) and CTS (Clear to Send) control frames to reserve wireless medium and silence hidden terminals.",
            keyFormulasOrPoints: [
              "Hidden Terminal Problem: Station A and C both can reach B but not each other. RTS/CTS broadcast from B silences C.",
              "NAV (Network Allocation Vector) timer tells all stations how long the medium will be occupied by the current frame transfer."
            ]
          }
        ],
        graphData: {
          title: "Throughput S vs Offered Load G (ALOHA protocols)",
          type: "line",
          labels: ["0.1", "0.3", "0.5 (Slotted Max)", "1.0", "1.5", "2.0"],
          datasets: [
            {
              label: "Pure ALOHA Throughput (Max ~18.4% at G=0.5)",
              data: [8.2, 16.4, 18.4, 13.5, 7.4, 3.6],
              borderColor: "#f43f5e",
              backgroundColor: "rgba(244, 63, 94, 0.15)",
              tension: 0.4
            },
            {
              label: "Slotted ALOHA Throughput (Max ~36.8% at G=1.0)",
              data: [9.0, 22.2, 30.3, 36.8, 33.5, 27.0],
              borderColor: "#10b981",
              backgroundColor: "rgba(16, 185, 129, 0.15)",
              tension: 0.4
            }
          ]
        }
      },
      {
        unitNumber: 4,
        title: "Network Layer & Shortest Path Routing",
        definition: "The Network layer handles end-to-end packet forwarding, logical IP addressing, and determining the optimal path across multiple interconnected routers.",
        coreExplanation: "Dijkstra's Link-State routing computes the shortest path from a single source to all destinations using global topological knowledge and greedy edge relaxation. Bellman-Ford Distance Vector routing operates iteratively where each router shares its estimated routing table with immediate neighbors. IP addressing divides addresses into Network IDs and Host IDs via Subnet Masks (CIDR notation) to prevent routing table explosion.",
        realWorldUses: "OSPF (Open Shortest Path First) runs on Dijkstra inside enterprise ISP backbones, while BGP (Border Gateway Protocol) uses path-vector principles across global internet autonomous systems.",
        pyqPattern: {
          weightage: "22 Marks (Top Priority for Passing!)",
          frequentQuestions: [
            "Apply Dijkstra's shortest path routing algorithm on a given network graph (10 Marks, Jun 2025)",
            "Explain Bellman-Ford algorithm and the Count-to-Infinity problem (7 Marks)",
            "Subnetting numericals: Calculate network address, broadcast address, and subnet mask for given CIDR IP (10 Marks)",
            "Compare IPv4 vs IPv6 header format and fragmentation mechanism (7 Marks)"
          ],
          studyPath: "If you master Dijkstra's table trace and IP Subnetting numericals in this unit, you almost guarantee 20 passing marks! Practice at least 3 subnetting problems from 2024/2025 papers."
        },
        topics: [
          {
            id: "cn-u4-t1",
            title: "Dijkstra's Link-State Routing Algorithm (OSPF Core)",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "4 times in 2024 & 2025",
            depthLevel: "Step-by-Step Table Execution on Graph",
            relatedTopics: ["Link-State Packets (LSPs)", "Greedy Edge Relaxation", "OSPF Hierarchical Routing"],
            summary: "Dijkstra finds the shortest path from source node S to all other nodes by maintaining a set N' of finalized nodes and repeatedly picking the node with minimum tentative distance D(v).",
            keyFormulasOrPoints: [
              "Relaxation Step: For each neighbor v of newly added node u, update D(v) = min(D(v), D(u) + cost(u, v))",
              "Time Complexity using Min-Priority Queue (Fibonacci Heap): O(|E| + |V| log |V|)",
              "Requires every router to have the full link topology database before executing Dijkstra locally."
            ]
          },
          {
            id: "cn-u4-t2",
            title: "IP Subnetting Numericals & CIDR Notation",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked every semester (10 Marks)",
            depthLevel: "Binary Subnet Mask & Host Range Calculation",
            relatedTopics: ["Classful vs Classless Addressing", "Subnet Mask", "Broadcast IP"],
            summary: "Subnetting splits a large IP network into smaller manageable logical subnets using CIDR slash notation (`/24`, `/28`).",
            keyFormulasOrPoints: [
              "Number of Subnets created by borrowing b bits = 2^b",
              "Number of Usable Host IP addresses per subnet with h host bits = 2^h - 2 (subtracting Network ID and Broadcast ID)",
              "Example: For /26 mask (255.255.255.192), host bits h = 6 -> Usable hosts per subnet = 2^6 - 2 = 62 hosts"
            ]
          },
          {
            id: "cn-u4-t3",
            title: "Bellman-Ford Distance Vector Routing & Count-to-Infinity",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Dec 2024",
            depthLevel: "Routing Table Exchange Trace & Split Horizon",
            relatedTopics: ["Routing Information Protocol (RIP)", "Split Horizon with Poison Reverse"],
            summary: "Distance Vector routers periodically exchange routing vectors only with direct neighbors. If a link breaks, bad distance estimates bounce back and forth, incrementing slowly up to infinity (`Count-to-Infinity Problem`).",
            keyFormulasOrPoints: [
              "Bellman-Ford Equation: Dx(y) = min_v [ cost(x, v) + Dv(y) ] for all neighbors v",
              "Split Horizon fix: Never advertise a route back to the neighbor from whom you learned that exact route."
            ]
          }
        ],
        graphData: {
          title: "Convergence Time & Overhead: Dijkstra vs Bellman-Ford",
          type: "bar",
          labels: ["Algorithm Complexity (Time)", "Network Message Overhead", "Convergence Speed (Time to settle after failure)"],
          datasets: [
            {
              label: "Dijkstra Link-State (OSPF)",
              data: [85, 90, 95],
              backgroundColor: "#6366f1"
            },
            {
              label: "Bellman-Ford Distance Vector (RIP)",
              data: [60, 40, 45],
              backgroundColor: "#f59e0b"
            }
          ]
        }
      },
      {
        unitNumber: 5,
        title: "Transport Layer & Application Layer Protocols",
        definition: "The Transport Layer provides reliable process-to-process communication across networks, while the Application Layer defines standard user service protocols like HTTP, DNS, and SMTP.",
        coreExplanation: "TCP guarantees reliable delivery using a 3-Way Handshake (SYN -> SYN-ACK -> ACK), sequence numbers, acknowledgments, and dynamic Congestion Control (Slow Start, Congestion Avoidance, Fast Retransmit). UDP is lightweight, header-minimal (8 bytes), and stateless for real-time video/gaming. DNS (Domain Name System) translates human-readable domain names to IP addresses using recursive and iterative hierarchy queries.",
        realWorldUses: "Every web page load uses TCP + TLS + HTTP/HTTPS, while online video calls (Zoom/Discord) rely on UDP to prevent latency buffers.",
        pyqPattern: {
          weightage: "18 Marks",
          frequentQuestions: [
            "Explain TCP 3-Way Handshake connection establishment and TCP Congestion Control window phases (10 Marks, Dec 2024)",
            "Compare TCP vs UDP header format and characteristics (7 Marks)",
            "Explain the architecture and query resolution of DNS and Electronic Mail (SMTP/MIME/IMAP) (7 Marks)"
          ],
          studyPath: "Draw the TCP Congestion Control graph (showing Slow Start exponential curve up to ssthresh, then additive increase). Understand how DNS root, TLD, and authoritative servers interact."
        },
        topics: [
          {
            id: "cn-u5-t1",
            title: "TCP Congestion Control (Slow Start, AIMD & Fast Recovery)",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "3 times in 2024 & 2025",
            depthLevel: "Phase Graph Drawing & Window Size Trajectory",
            relatedTopics: ["Congestion Window (cwnd)", "Slow Start Threshold (ssthresh)", "3 Duplicate ACKs vs Timeout"],
            summary: "TCP regulates transmission rate dynamically using congestion window `cwnd`. Slow Start doubles `cwnd` every RTT until `ssthresh`. Congestion Avoidance increments `cwnd` by 1 MSS linearly (AIMD). Upon detecting packet loss via 3 duplicate ACKs, Fast Recovery halves `ssthresh` and sets `cwnd = ssthresh` without dropping to 1.",
            keyFormulasOrPoints: [
              "Slow Start Phase: cwnd = cwnd * 2 every round trip (exponential growth up to ssthresh)",
              "Congestion Avoidance Phase: cwnd = cwnd + 1 MSS every round trip (Additive Increase)",
              "Timeout Event (Severe Loss): ssthresh = cwnd / 2; cwnd = 1 MSS (Restart Slow Start)",
              "3 Duplicate ACKs Event: ssthresh = cwnd / 2; cwnd = ssthresh + 3 MSS (Fast Retransmit & Recovery)"
            ]
          },
          {
            id: "cn-u5-t2",
            title: "TCP vs UDP Header Architecture & 3-Way Handshake",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in May 2024",
            depthLevel: "Header Field Comparison & SYN/ACK Flag State",
            relatedTopics: ["Port Numbers", "Checksum Calculation", "Flow Control Window Field"],
            summary: "TCP header is 20-60 bytes containing Sequence Number, Acknowledgment Number, Window Size, and control flags (SYN, ACK, FIN, RST). UDP header is strictly 8 bytes containing only Source Port, Destination Port, Length, and Checksum.",
            keyFormulasOrPoints: [
              "3-Way Handshake: 1) Client sends SYN (seq = x), 2) Server sends SYN-ACK (seq = y, ack = x+1), 3) Client sends ACK (seq = x+1, ack = y+1)",
              "Connection Teardown: 4-Way Handshake using FIN and ACK control flags to gracefully close both directions."
            ]
          },
          {
            id: "cn-u5-t3",
            title: "Domain Name System (DNS) Query Hierarchy & Email Protocols",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Jun 2025",
            depthLevel: "Iterative vs Recursive Query Flowchart",
            relatedTopics: ["Root DNS Servers", "TLD Nameservers", "SMTP vs IMAP/POP3"],
            summary: "DNS resolves hostnames (`www.example.com`) to IP addresses by querying Root -> Top-Level Domain (.com) -> Authoritative Nameservers. SMTP pushes outgoing mail between servers over port 25, while IMAP/POP3 retrieves incoming mail from mailboxes.",
            keyFormulasOrPoints: [
              "Recursive Query: DNS resolver takes full responsibility and queries upper servers until IP is found and returned to client.",
              "Iterative Query: Nameserver returns referral address of next lower-level server; client resolver queries each tier iteratively."
            ]
          }
        ],
        graphData: {
          title: "TCP Congestion Control Window Size over Time",
          type: "line",
          labels: ["RTT 1", "RTT 2", "RTT 3", "RTT 4 (ssthresh)", "RTT 5", "RTT 6", "RTT 7 (Packet Loss)", "RTT 8"],
          datasets: [
            {
              label: "Congestion Window (cwnd in KBs)",
              data: [1, 2, 4, 8, 9, 10, 1, 2],
              borderColor: "#10b981",
              backgroundColor: "rgba(16, 185, 129, 0.2)",
              tension: 0.1
            }
          ]
        }
      }
    ]
  },
  {
    id: "ml",
    title: "Machine Learning (ML)",
    code: "CS-601",
    color: "#a855f7",
    accentBadge: "badge-purple",
    position: [35, 0, 0], // 3D World coordinates for this Zone
    description: "Mathematical foundations, Deep Neural Networks, CNNs, LSTMs, and Reinforcement Learning.",
    units: [
      {
        unitNumber: 1,
        title: "Mathematical Foundations & Supervised vs Unsupervised",
        definition: "Machine Learning enables systems to learn patterns from data without being explicitly programmed using statistical modeling, linear algebra, and convex optimization.",
        coreExplanation: "Supervised learning maps inputs X to outputs Y using labeled training data (Regression for continuous values, Classification for discrete categories). Unsupervised learning discovers hidden structures inside unlabeled data (Clustering via K-Means, Dimensionality Reduction via PCA). Data preprocessing (normalization, one-hot encoding, data augmentation) ensures gradient convergence and prevents bias.",
        realWorldUses: "Predicting house prices (Linear Regression), customer segmentation (K-Means clustering), and medical diagnosis.",
        pyqPattern: {
          weightage: "16 Marks",
          frequentQuestions: [
            "Differentiate between Supervised, Unsupervised, and Reinforcement learning with real examples (7 Marks, Jun 2025)",
            "Explain data preprocessing techniques: Normalization vs Standardization and Data Augmentation (7 Marks)",
            "Explain hypothesis formulation, loss/cost functions, and bias-variance tradeoff (10 Marks)"
          ],
          studyPath: "Understand the clear table comparison between Supervised vs Unsupervised. Know the formulas for Min-Max Normalization and Z-score Standardization."
        },
        topics: [
          {
            id: "ml-u1-t1",
            title: "Supervised, Unsupervised & Reinforcement Learning Paradigm Comparison",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in Jun 2025 & Dec 2024",
            depthLevel: "Table Comparison & Real-World Use Cases",
            relatedTopics: ["Regression vs Classification", "Clustering (K-Means)", "Reward Signal (MDP)"],
            summary: "Supervised learning optimizes models using labeled ground truth Y (e.g. predicting price or class). Unsupervised learning groups unlabeled data X based on distance metrics or density. Reinforcement learning trains autonomous agents via trial-and-error rewards inside dynamic environments.",
            keyFormulasOrPoints: [
              "Supervised Loss Objective: Minimize Sum of Squared Errors J(w) = (1/2m) * Sum (h(x_i) - y_i)^2",
              "Unsupervised Clustering Objective: Minimize Within-Cluster Sum of Squares (WCSS / Inertia)",
              "Reinforcement Learning: Agent maximizes cumulative discounted future reward R = Sum (gamma^t * r_t)"
            ]
          },
          {
            id: "ml-u1-t2",
            title: "Data Preprocessing: Min-Max Normalization vs Z-Score Standardization",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in May 2024",
            depthLevel: "Exact Formula & Numerical Transformation",
            relatedTopics: ["Feature Scaling", "One-Hot Encoding", "Outlier Sensitivity"],
            summary: "Raw features with vastly different numerical ranges (e.g. Age [0-100] vs Salary [10k-1M]) skew gradient descent trajectories. Normalization scales features precisely to [0, 1], while Standardization centers features around zero mean with unit standard deviation.",
            keyFormulasOrPoints: [
              "Min-Max Normalization: X_norm = (X - X_min) / (X_max - X_min) -> Output range exactly [0, 1]",
              "Z-Score Standardization: X_std = (X - mu) / sigma -> Output has mean mu = 0 and std sigma = 1",
              "Use Standardization when data follows Gaussian distribution or has extreme outliers."
            ]
          },
          {
            id: "ml-u1-t3",
            title: "Bias vs Variance Tradeoff & Overfitting Prevention",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked across all 3 recent papers",
            depthLevel: "Error Curves Diagram & Regularization Link",
            relatedTopics: ["Underfitting vs Overfitting", "Cross-Validation", "L1/L2 Regularization"],
            summary: "Total Generalization Error = Bias^2 + Variance + Irreducible Error. High Bias occurs when simple models underfit patterns. High Variance occurs when overly complex models memorize training noise, causing poor validation accuracy.",
            keyFormulasOrPoints: [
              "Bias: Error between average model prediction and true ground truth value (Underfitting indicator)",
              "Variance: Sensitivity of model predictions to fluctuations in the specific training sample (Overfitting indicator)",
              "Optimal Model: Sweet spot where training error and validation error converge at minimum combined loss."
            ]
          }
        ],
        graphData: {
          title: "Bias vs Variance Tradeoff (Underfitting to Overfitting Curve)",
          type: "line",
          labels: ["Low Model Complexity", "Medium (Optimal)", "High Model Complexity"],
          datasets: [
            {
              label: "Training Error",
              data: [80, 20, 5],
              borderColor: "#06b6d4",
              tension: 0.4
            },
            {
              label: "Validation / Test Error",
              data: [85, 25, 65],
              borderColor: "#f43f5e",
              tension: 0.4
            }
          ]
        }
      },
      {
        unitNumber: 2,
        title: "Neural Networks, Gradient Descent & Backpropagation",
        definition: "Artificial Neural Networks stack layers of interconnected artificial neurons with non-linear activation functions optimized through iterative gradient computation.",
        coreExplanation: "Non-linearity activation functions (Sigmoid, ReLU, Leaky ReLU) allow multi-layer networks to learn complex non-linear decision boundaries. Gradient Descent iteratively updates weights w = w - alpha * dL/dw by stepping in the direction of steepest loss descent. Backpropagation applies the chain rule of calculus from output back to input layers to compute exact weight gradients efficiently. Regularization (Dropout and L2 weight decay) prevents overfitting.",
        realWorldUses: "Powering all modern Deep Learning models, from speech recognition to credit fraud detection.",
        pyqPattern: {
          weightage: "22 Marks (Top High-Yield Passing Unit!)",
          frequentQuestions: [
            "Explain Backpropagation algorithm step-by-step with mathematical equations (10 Marks, May 2024 & Dec 2024)",
            "Compare Activation Functions: Sigmoid, Tanh, and ReLU (Explain Vanishing Gradient Problem) (10 Marks)",
            "Explain Regularization techniques: L1 vs L2 regularization, Dropout, and Batch Normalization (7 Marks)"
          ],
          studyPath: "Memorize why ReLU f(x) = max(0, x) solves the vanishing gradient problem compared to Sigmoid. Write out the 4 steps of Backpropagation clearly."
        },
        topics: [
          {
            id: "ml-u2-t1",
            title: "Backpropagation Calculus Derivation (Chain Rule)",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "4 times across 2024 & 2025 (Guaranteed 10 Marks)",
            depthLevel: "Exact Partial Derivative Equations & 4-Step Loop",
            relatedTopics: ["Forward Propagation", "Loss Function Gradients", "Weight Update Rule"],
            summary: "Backpropagation computes the gradient of the loss function with respect to every weight in the network by propagating error delta backward from output layers using multivariable calculus chain rule.",
            keyFormulasOrPoints: [
              "Step 1 Forward Pass: Compute layer activations z^[l] = W^[l] * a^[l-1] + b^[l], and a^[l] = g(z^[l])",
              "Step 2 Output Error Delta: delta^[L] = (a^[L] - y) * g'(z^[L])",
              "Step 3 Backward Delta Propagation: delta^[l] = ( (W^[l+1])^T * delta^[l+1] ) * g'(z^[l])",
              "Step 4 Weight Gradient Calculation: dL/dW^[l] = delta^[l] * (a^[l-1])^T; update W = W - alpha * dL/dW"
            ]
          },
          {
            id: "ml-u2-t2",
            title: "Activation Functions & The Vanishing Gradient Problem",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in Dec 2024 & Jun 2025",
            depthLevel: "Derivative Curves & ReLU Advantage Analysis",
            relatedTopics: ["Sigmoid vs Tanh vs ReLU vs Leaky ReLU", "Softmax for Classification"],
            summary: "Sigmoid and Tanh squash inputs to [-1, 1], causing derivatives to shrink near zero for large inputs (`Vanishing Gradients`). When multiplied across deep layers during backpropagation, gradients vanish to zero, freezing early layer weights. ReLU f(x) = max(0, x) maintains derivative 1 for positive inputs, enabling deep networks to train rapidly.",
            keyFormulasOrPoints: [
              "Sigmoid: g(z) = 1 / (1 + e^-z). Derivative g'(z) = g(z) * (1 - g(z)) -> Max derivative is only 0.25!",
              "ReLU: g(z) = max(0, z). Derivative g'(z) = 1 if z > 0, and 0 if z <= 0 (Solves vanishing gradient!)",
              "Leaky ReLU: g(z) = max(0.01z, z) -> Prevents 'Dying ReLU' problem when negative inputs freeze at zero."
            ]
          },
          {
            id: "ml-u2-t3",
            title: "Regularization: L1 vs L2, Dropout & Batch Normalization",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in May 2024",
            depthLevel: "Penalty Formulas & Dropout Node Masking",
            relatedTopics: ["Weight Decay", "Lasso vs Ridge Regression", "Internal Covariate Shift"],
            summary: "Regularization constrains weight magnitudes to prevent memorizing training noise. L2 (Ridge) penalizes squared weights (`Weight Decay`), L1 (Lasso) drives redundant weights exactly to zero (`Feature Selection`), and Dropout randomly zeroes out neuron activations with probability p during training to force robust feature learning.",
            keyFormulasOrPoints: [
              "L2 Regularization Loss: J_reg = J_orig + (lambda / 2m) * Sum(W^2) -> Shrinks weights smoothly without zeroing",
              "L1 Regularization Loss: J_reg = J_orig + (lambda / m) * Sum(|W|) -> Creates sparse models by setting weights to 0",
              "Batch Normalization: Normalizes hidden layer inputs across mini-batch to mean 0, variance 1 before applying scale/shift gamma and beta."
            ]
          }
        ],
        graphData: {
          title: "Activation Functions Output Comparison",
          type: "line",
          labels: ["-4", "-2", "0", "2", "4"],
          datasets: [
            {
              label: "Sigmoid 1/(1+e^-x)",
              data: [0.01, 0.11, 0.5, 0.88, 0.98],
              borderColor: "#a855f7",
              tension: 0.4
            },
            {
              label: "ReLU max(0, x)",
              data: [0, 0, 0, 2, 4],
              borderColor: "#10b981",
              tension: 0.1
            }
          ]
        }
      },
      {
        unitNumber: 3,
        title: "Convolutional Neural Networks (CNNs)",
        definition: "CNNs specialize in spatial grid data like images by applying localized learnable filter convolutions, pooling subsampling, and parameter sharing.",
        coreExplanation: "A Convolutional layer sweeps a small kernel (e.g. 3x3) across the input matrix, calculating dot products to detect spatial features (edges, textures). Padding (Zero/Same) preserves spatial dimensions at borders, while Stride determines step size. Pooling (Max/Average) reduces spatial resolution while retaining dominant features, creating translation invariance. 1x1 Convolutions perform dimensionality reduction across channel depth.",
        realWorldUses: "Self-driving car pedestrian detection, facial recognition, and medical MRI scan cancer detection.",
        pyqPattern: {
          weightage: "18 Marks",
          frequentQuestions: [
            "Explain the architecture of a Convolutional Neural Network: Convolution, Pooling, and Flattening layers (10 Marks, Jun 2025)",
            "Calculate output dimensions given input volume W, Filter F, Padding P, and Stride S (Output = (W - F + 2P)/S + 1) (7 Marks)",
            "Explain Transfer Learning and One-Shot Learning with real-world examples (7 Marks)"
          ],
          studyPath: "Memorize the formula: Output Size = [(W - F + 2P)/S] + 1. If given 32x32 image with 3x3 filter, stride 1, padding 0 -> output is 30x30. Practice drawing a clean CNN architecture pipeline diagram."
        },
        topics: [
          {
            id: "ml-u3-t1",
            title: "CNN Layer Pipeline & Output Dimension Formula Calculation",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked across all 3 recent papers",
            depthLevel: "Exact Dimension Formula & Parameter Count Calculation",
            relatedTopics: ["Filter Kernels", "Zero / Same Padding", "Stride Parameter"],
            summary: "CNNs replace dense fully-connected weights with localized spatial filters that sweep across input feature maps. The exact spatial dimensions after applying filter F, padding P, and stride S must be computed accurately.",
            keyFormulasOrPoints: [
              "Spatial Output Dimension Size = [ (W - F + 2 * P) / S ] + 1, where W is input width/height",
              "Number of Trainable Parameters in Conv Layer = (Filter_Height * Filter_Width * Input_Channels + 1_bias) * Number_of_Filters",
              "Example: 32x32x3 image convolved with ten 3x3 filters, padding 1, stride 1 -> Output = [(32-3+2)/1]+1 = 32x32x10 volume!"
            ]
          },
          {
            id: "ml-u3-t2",
            title: "Pooling Operations (Max vs Average) & Spatial Invariance",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Jun 2025",
            depthLevel: "2x2 Subsampling Grid Mechanics",
            relatedTopics: ["Translation Invariance", "Dimensionality Reduction", "Flattening to Dense Layer"],
            summary: "Pooling subsamples spatial dimensions without learnable weights to reduce computation and make feature detection invariant to slight shifts or rotations in input images. Max Pooling extracts the dominant feature response (e.g. brightest edge), while Average Pooling computes background average.",
            keyFormulasOrPoints: [
              "2x2 Max Pooling with Stride 2 halves width and height exactly: 32x32 -> 16x16 (75% reduction in pixel count!)",
              "Pooling layers have zero trainable parameters (pure non-linear subsampling function)."
            ]
          },
          {
            id: "ml-u3-t3",
            title: "Transfer Learning & Fine-Tuning Pre-trained Architectures",
            necessity: "Concept Builder ⭐",
            pyqCount: "Asked in May 2024",
            depthLevel: "Workflow Architecture Overview",
            relatedTopics: ["ImageNet Pre-training", "Feature Extractor Freezing", "Domain Adaptation"],
            summary: "Instead of training deep CNNs from scratch on small datasets (which causes severe overfitting), Transfer Learning takes models pre-trained on massive datasets (like ImageNet with 1.2M images), freezes early convolutional feature-detector layers, and fine-tunes only the final dense classification heads on the new target task.",
            keyFormulasOrPoints: [
              "Feature Extraction Mode: Freeze all conv layers (weights fixed), train only new output Dense layer.",
              "Fine-Tuning Mode: Unfreeze top conv layers and train with ultra-small learning rate (alpha = 0.0001) to adapt high-level features."
            ]
          }
        ],
        graphData: {
          title: "Parameter Reduction: Dense vs Convolutional Layer (for 224x224 RGB)",
          type: "bar",
          labels: ["Fully Connected Dense Layer (1000 neurons)", "CNN Layer (64 Filters of 3x3x3)"],
          datasets: [
            {
              label: "Total Trainable Parameters (Millions vs Thousands)",
              data: [150.5, 0.0017],
              backgroundColor: ["#f43f5e", "#10b981"]
            }
          ]
        }
      },
      {
        unitNumber: 4,
        title: "RNNs, LSTMs & Reinforcement Learning",
        definition: "Recurrent Neural Networks process sequential/temporal data using hidden state loops, while Reinforcement Learning trains agents via rewards in an environment.",
        coreExplanation: "Standard RNNs suffer from vanishing/exploding gradients over long sequences. LSTMs (Long Short-Term Memory) solve this using a dedicated cell state protected by three gates: Forget gate (clears old irrelevant memory), Input gate (writes new data), and Output gate. In Reinforcement Learning, an agent navigates a Markov Decision Process (MDP) defined by States (S), Actions (A), Transition probabilities (P), and Rewards (R). Q-learning updates action-value estimates iteratively using Bellman optimality equations.",
        realWorldUses: "ChatGPT / Transformers (evolution of attention & sequence modeling), AlphaGo beating world chess/Go champions, and robotic arm control.",
        pyqPattern: {
          weightage: "20 Marks",
          frequentQuestions: [
            "Explain LSTM cell architecture with its three gates (Forget, Input, Output) and how it solves vanishing gradients (10 Marks, Dec 2024)",
            "Explain Markov Decision Process (MDP) and Bellman Optimality Equations (10 Marks, May 2024)",
            "Explain Q-learning and SARSA reinforcement learning algorithms (7 Marks)"
          ],
          studyPath: "Draw the LSTM block cell clearly showing the sigmoid and tanh gates. State the exact Bellman equation: Q(s,a) = R(s,a) + gamma * max_a' Q(s', a')."
        },
        topics: [
          {
            id: "ml-u4-t1",
            title: "LSTM Cell Architecture & 3 Gating Equations (Forget, Input, Output)",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "3 times across recent papers",
            depthLevel: "Exact Gate Equations & Cell State Conveyor Belt Diagram",
            relatedTopics: ["Vanilla RNN Vanishing Gradients", "Cell State C_t vs Hidden State h_t", "GRU Comparison"],
            summary: "LSTMs introduce a linear cell state C_t that acts like a protected conveyor belt across time steps, enabling error gradients to flow backward indefinitely without vanishing. Access to C_t is regulated by three sigmoid gates.",
            keyFormulasOrPoints: [
              "Forget Gate: f_t = sigma(W_f * [h_{t-1}, x_t] + b_f) -> Decides what proportion of old cell state C_{t-1} to discard (0=forget, 1=keep)",
              "Input Gate: i_t = sigma(W_i * [h_{t-1}, x_t] + b_i) and Candidate C~_t = tanh(W_c * [h_{t-1}, x_t] + b_c) -> Updates cell state C_t = f_t * C_{t-1} + i_t * C~_t",
              "Output Gate: o_t = sigma(W_o * [h_{t-1}, x_t] + b_o) -> Computes final hidden state h_t = o_t * tanh(C_t)"
            ]
          },
          {
            id: "ml-u4-t2",
            title: "Markov Decision Process (MDP) & Bellman Optimality Equations",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in May 2024 & Jun 2025",
            depthLevel: "State-Action Value Q(s,a) Derivation",
            relatedTopics: ["States, Actions, Transition Probabilities, Rewards", "Discount Factor Gamma"],
            summary: "An MDP models sequential decision-making under uncertainty. The Bellman equation expresses the value of a state in terms of immediate reward plus the discounted optimal value of the next state.",
            keyFormulasOrPoints: [
              "MDP Tuple: (S, A, P, R, gamma) -> State space S, Action space A, Transition P(s'|s,a), Reward function R(s,a), Discount factor gamma in [0, 1)",
              "Bellman Optimality Equation for Q-value: Q*(s, a) = R(s, a) + gamma * Sum_s' [ P(s'|s,a) * max_a' Q*(s', a') ]"
            ]
          },
          {
            id: "ml-u4-t3",
            title: "Model-Free Q-Learning vs SARSA (Off-Policy vs On-Policy)",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Dec 2024",
            depthLevel: "Update Rule Equations Comparison",
            relatedTopics: ["Temporal Difference (TD) Error", "Epsilon-Greedy Exploration"],
            summary: "Q-learning is an off-policy temporal difference algorithm that updates Q-values using the maximum possible reward of the next state (`max_a' Q(s', a')`), regardless of which action the agent actually picks. SARSA is on-policy, updating using the actual next action (`Q(s', a')`) selected by the current epsilon-greedy policy.",
            keyFormulasOrPoints: [
              "Q-Learning Update Rule: Q(s,a) = Q(s,a) + alpha * [ R + gamma * max_a' Q(s', a') - Q(s,a) ]",
              "SARSA Update Rule: Q(s,a) = Q(s,a) + alpha * [ R + gamma * Q(s', a') - Q(s,a) ] (Requires next action a' from tuple S-A-R-S-A)"
            ]
          }
        ],
        graphData: {
          title: "Memory Retention over Sequence Length: RNN vs LSTM",
          type: "line",
          labels: ["Step 5", "Step 20", "Step 50", "Step 100", "Step 200"],
          datasets: [
            {
              label: "Vanilla RNN Gradient Signal Strength (%)",
              data: [90, 40, 5, 0.1, 0],
              borderColor: "#f43f5e",
              tension: 0.3
            },
            {
              label: "LSTM Protected Cell State Signal Strength (%)",
              data: [98, 95, 92, 88, 85],
              borderColor: "#06b6d4",
              tension: 0.3
            }
          ]
        }
      },
      {
        unitNumber: 5,
        title: "SVMs, Bayesian Learning & Applications",
        definition: "Support Vector Machines find the optimal maximum-margin separating hyperplane between classes, while Bayesian learning computes posterior probabilities using Bayes' Theorem.",
        coreExplanation: "SVM maximizes the margin (distance between support vectors of opposing classes). When data is not linearly separable, SVM applies the Kernel Trick (RBF/Gaussian kernel) to project data into a higher-dimensional space where linear separation is possible. Naive Bayes classifiers apply P(C|X) = [P(X|C) * P(C)] / P(X) assuming conditional independence between features.",
        realWorldUses: "Spam email filtering (Naive Bayes classifier), bio-informatics gene classification (SVM), and computer vision pipelines.",
        pyqPattern: {
          weightage: "14-16 Marks",
          frequentQuestions: [
            "Explain Support Vector Machines (SVM), Maximum Margin Hyperplane, and Kernel Trick (10 Marks, Jun 2025)",
            "Explain Bayesian learning and Naive Bayes classifier algorithm (7 Marks)",
            "Explain the architecture and significance of ImageNet Competition (AlexNet/ResNet case study) (7 Marks)"
          ],
          studyPath: "Draw the SVM maximum margin diagram showing support vectors right on the margin borders (+1 and -1 hyperplanes)."
        },
        topics: [
          {
            id: "ml-u5-t1",
            title: "Support Vector Machines (SVM), Maximum Margin & Kernel Trick",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "3 times across recent papers",
            depthLevel: "Hyperplane Geometry Drawing & Kernel Function Formulas",
            relatedTopics: ["Support Vectors", "Lagrange Multipliers Optimization", "RBF / Polynomial Kernels"],
            summary: "SVM constructs the separating hyperplane w^T * x + b = 0 that maximizes the geometric margin 2 / ||w|| between positive and negative training classes. When classes overlap non-linearly, Kernel functions compute dot products in higher-dimensional feature space without explicit projection computation (`Kernel Trick`).",
            keyFormulasOrPoints: [
              "Geometric Margin Optimization Objective: Minimize (1/2) * ||w||^2 subject to y_i * (w^T * x_i + b) >= 1 for all i",
              "Support Vectors: The exact training points lying right on the boundary planes w^T * x + b = +1 and -1.",
              "Radial Basis Function (RBF) Kernel: K(x_i, x_j) = exp( -gamma * ||x_i - x_j||^2 )"
            ]
          },
          {
            id: "ml-u5-t2",
            title: "Bayesian Learning & Naive Bayes Classifier Formula",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Dec 2024",
            depthLevel: "Probability Calculation & Conditional Independence Assumption",
            relatedTopics: ["Prior Probability P(C)", "Likelihood P(X|C)", "Laplace Smoothing"],
            summary: "Naive Bayes calculates the posterior probability of class C given feature vector X using Bayes' theorem under the simplifying assumption that every feature is conditionally independent given the class.",
            keyFormulasOrPoints: [
              "Bayes Theorem: Posterior P(C_k | X) = [ P(X | C_k) * P(C_k) ] / P(X)",
              "Naive Conditional Independence Expansion: P(X | C_k) = P(x_1 | C_k) * P(x_2 | C_k) * ... * P(x_n | C_k)",
              "Laplace Add-One Smoothing prevents zero probability product when an unseen feature word appears during testing: P(x_i | C) = (Count + 1) / (Total_Words + Vocabulary_Size)"
            ]
          },
          {
            id: "ml-u5-t3",
            title: "Deep Learning Case Studies: AlexNet & ResNet Skip Connections",
            necessity: "Concept Builder ⭐",
            pyqCount: "Asked in Jun 2025",
            depthLevel: "Skip Connection Residual Block Mechanics",
            relatedTopics: ["Degradation Problem in Deep Nets", "Identity Mapping", "ImageNet Benchmark"],
            summary: "As neural networks exceed 30+ layers, training accuracy degrades due to vanishing gradients. ResNet (Residual Networks) introduces skip/shortcut connections that add input identity vector x directly to output: H(x) = F(x) + x, allowing models with 152+ layers to train smoothly.",
            keyFormulasOrPoints: [
              "Residual Block Output: a^[l+2] = ReLU( z^[l+2] + a^[l] ) -> Gradients flow backward across shortcut identity even if F(x) weights vanish to zero!"
            ]
          }
        ],
        graphData: {
          title: "Classification Accuracy on Complex Dataset",
          type: "bar",
          labels: ["Linear Classifier", "Naive Bayes", "SVM with RBF Kernel", "Deep CNN (AlexNet)"],
          datasets: [
            {
              label: "Test Accuracy Score (%)",
              data: [68, 74, 88, 96],
              backgroundColor: ["#64748b", "#f59e0b", "#818cf8", "#a855f7"]
            }
          ]
        }
      }
    ]
  },
  {
    id: "cd",
    title: "Compiler Design (CD)",
    code: "CS-603",
    color: "#10b981",
    accentBadge: "badge-emerald",
    position: [0, 0, 35], // 3D World coordinates for this Zone
    description: "Translating high-level source code into optimized machine binary through 6 rigorous analytical phases.",
    units: [
      {
        unitNumber: 1,
        title: "Introduction to Compiling & Lexical Analysis",
        definition: "A Compiler converts high-level programming code into executable machine code across 6 structured phases. Lexical analysis (Scanner) reads input character streams and converts them into meaningful tokens.",
        coreExplanation: "The 6 phases are: Lexical Analysis -> Syntax Analysis -> Semantic Analysis -> Intermediate Code Generation -> Code Optimization -> Target Code Generation. Symbol tables and Error handling span all phases. Lexical analyzers use Regular Expressions to specify tokens, compile them into Non-Deterministic Finite Automata (NFA), and convert them to Deterministic Finite Automata (DFA) for O(N) token recognition. LEX is an automated scanner generator tool.",
        realWorldUses: "Powering GCC, Clang/LLVM, Python CPython interpreter tokenization, and code syntax highlighters.",
        pyqPattern: {
          weightage: "16 Marks",
          frequentQuestions: [
            "Explain the analysis-synthesis model and the 6 phases of a compiler with a diagram (10 Marks, Dec 2024 & May 2024)",
            "Explain input buffering schemes and two-buffer pairs in lexical analysis (7 Marks)",
            "Explain the design of LEX scanner generator tool (7 Marks)"
          ],
          studyPath: "Memorize the block diagram showing the 6 phases plus the Symbol Table and Error Handler on the side. This is asked almost every year without fail!"
        },
        topics: [
          {
            id: "cd-u1-t1",
            title: "The 6 Phases of a Compiler & Analysis-Synthesis Architecture",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked across every single paper (Guaranteed 10 Marks)",
            depthLevel: "Complete Block Diagram & Phase Transformation Trace",
            relatedTopics: ["Front-End vs Back-End", "Symbol Table Management", "Error Handler Interface"],
            summary: "A compiler divides compilation into Front-End Analysis (Lexical, Syntax, Semantic) and Back-End Synthesis (ICG, Optimization, Target Code Generation).",
            keyFormulasOrPoints: [
              "Phase 1 Lexical Analysis: Converts character stream into stream of Tokens (token_name, attribute_value)",
              "Phase 2 Syntax Analysis (Parser): Verifies grammar and builds hierarchical Abstract Syntax Tree (AST)",
              "Phase 3 Semantic Analysis: Enforces type checking, scope rules, and implicit type conversions",
              "Phase 4 Intermediate Code Generation: Generates Three-Address Code (3AC) or Quadruples",
              "Phase 5 Code Optimization: Eliminates redundant computation to improve speed and reduce size",
              "Phase 6 Target Code Generation: Assigns CPU registers and emits machine assembly instructions"
            ]
          },
          {
            id: "cd-u1-t2",
            title: "Lexical Input Buffering Schemes (Two-Buffer Pair & Sentinels)",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Dec 2024",
            depthLevel: "Buffer Pointer Diagram & Sentinel Optimization",
            relatedTopics: ["Forward Pointer vs Lexeme Begin Pointer", "Disk I/O Block Transfer"],
            summary: "To avoid expensive character-by-character system calls during tokenization, lexical analyzers read input chunks into two alternating N-byte buffers. Two pointers (`lexeme_begin` and `forward`) sweep across buffers to identify token boundaries. Appending an EOF sentinel character at the end of each buffer eliminates the extra bounds-check condition on every character read.",
            keyFormulasOrPoints: [
              "Buffer reloading occurs seamlessly when the forward pointer crosses from Buffer 1 into Buffer 2.",
              "Sentinel optimization: Placing EOF character at buffer ends cuts inner loop comparisons from 2 checks down to 1 check per character."
            ]
          },
          {
            id: "cd-u1-t3",
            title: "Regular Expressions to NFA (Thompson's Construction) to DFA",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in May 2024",
            depthLevel: "Automata State Diagram Construction & Subset Construction Algorithm",
            relatedTopics: ["Epsilon-Closure Computation", "DFA State Minimization"],
            summary: "Lexical rules defined by regular expressions are compiled into Non-Deterministic Finite Automata (NFA) via Thompson's construction (using epsilon transitions for union, concatenation, and Kleene star). The Subset Construction algorithm converts the NFA into a Deterministic Finite Automaton (DFA) for fast O(N) linear-time token matching.",
            keyFormulasOrPoints: [
              "Epsilon-Closure(s): Set of all NFA states reachable from state s on transitions labeled strictly with epsilon.",
              "Subset Construction State Transition: D-State T on input symbol a -> Epsilon-Closure( Move(T, a) )"
            ]
          }
        ],
        graphData: {
          title: "Execution Speed & Memory Overhead across Compiler Phases",
          type: "bar",
          labels: ["Lexical Analysis", "Syntax Parsing", "Semantic Check", "Optimization Phase"],
          datasets: [
            {
              label: "Time Spent (%) during Compilation of Large Project",
              data: [25, 30, 15, 30],
              backgroundColor: "#10b981"
            }
          ]
        }
      },
      {
        unitNumber: 2,
        title: "Syntax Analysis & LR Parser Tables (Core Unit)",
        definition: "Syntax Analysis (Parser) verifies whether the stream of tokens satisfies the Context-Free Grammar (CFG) rules of the programming language, constructing a Parse Tree.",
        coreExplanation: "Top-Down parsers (like LL(1)) construct parse trees from root to leaves using predictive table lookups after eliminating Left Recursion and performing Left Factoring. Bottom-Up parsers (Shift-Reduce, SLR, LALR, CLR) construct trees from leaves up to the start symbol using shift, reduce, accept, and error actions. LALR(1) merges states with identical core items from CLR(1), making it the optimal balance of power and compact table size used by YACC/Bison.",
        realWorldUses: "Used inside syntax parsers for C++, Rust, JSON validators, and SQL query engines.",
        pyqPattern: {
          weightage: "26 Marks (THE Single Highest Weightage Passing Unit!)",
          frequentQuestions: [
            "Construct SLR(1) / LALR(1) parsing table for a given grammar and check if it is LR(0)/SLR (10-14 Marks, May 2024 & Jun 2025)",
            "Eliminate Left Recursion and perform Left Factoring on the given grammar, then compute FIRST and FOLLOW sets (10 Marks)",
            "Compare SLR, LALR, and CLR parsers in terms of state count and parsing power (7 Marks)",
            "Explain S-attributed vs L-attributed definitions and bottom-up evaluation of syntax trees (7 Marks)"
          ],
          studyPath: "CRITICAL PASSING ADVICE: You MUST practice computing FIRST and FOLLOW sets and constructing canonical LR(0) items. An SLR(1) table construction problem guarantees 10-14 marks."
        },
        topics: [
          {
            id: "cd-u2-t1",
            title: "FIRST and FOLLOW Sets Computation & Left Recursion Elimination",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in every single examination (Guaranteed 10 Marks)",
            depthLevel: "Exact Rules & Step-by-Step Grammar Transformation",
            relatedTopics: ["Top-Down Predictive LL(1) Parsing Table", "Left Factoring"],
            summary: "Top-Down LL(1) parsers fail on left-recursive grammars (`A -> A alpha | beta`) because they enter infinite loops. Immediate left recursion is eliminated by introducing new non-terminal A': `A -> beta A'` and `A' -> alpha A' | epsilon`. FIRST(X) is the set of terminals that begin strings derived from X. FOLLOW(A) is the set of terminals that can appear immediately to the right of A in any sentential form.",
            keyFormulasOrPoints: [
              "Left Recursion Elimination Formula: A -> A * alpha | beta becomes: A -> beta * A' and A' -> alpha * A' | epsilon",
              "FIRST Set Rule: If X -> epsilon is a production, add epsilon to FIRST(X). If X -> Y1 Y2 Y3, add FIRST(Y1) (excluding epsilon) to FIRST(X).",
              "FOLLOW Set Rule: Always add end-of-input marker $ to FOLLOW(Start Symbol S). If A -> alpha B beta, add everything in FIRST(beta) (except epsilon) to FOLLOW(B). If beta can derive epsilon, also add FOLLOW(A) to FOLLOW(B)."
            ]
          },
          {
            id: "cd-u2-t2",
            title: "SLR(1) Parsing Table Construction & Canonical LR(0) Items",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked across 2024 & 2025 (10-14 Marks)",
            depthLevel: "Full LR(0) Automaton Drawing & Shift/Reduce Table Entries",
            relatedTopics: ["Shift-Reduce Conflicts", "Reduce-Reduce Conflicts", "LALR(1) vs CLR(1)"],
            summary: "Simple LR (SLR) parsers build a DFA of canonical LR(0) items (`A -> alpha . beta`). When the dot reaches the end of a production (`A -> gamma .`), an SLR parser places REDUCE actions in the table precisely under the columns corresponding to FOLLOW(A), avoiding unnecessary reduce-reduce conflicts.",
            keyFormulasOrPoints: [
              "Closure(I) Rule: If LR(0) item A -> alpha . B beta is in I, add B -> . gamma for all productions of non-terminal B.",
              "Goto(I, X) Rule: Move dot over symbol X for all items in I where X immediately follows the dot, then take Closure.",
              "SLR(1) Table Reduce Rule: If item A -> gamma . is in state I_k (where A != S'), set Action[k, a] = Reduce by A -> gamma for EVERY terminal symbol a belonging to FOLLOW(A)."
            ]
          },
          {
            id: "cd-u2-t3",
            title: "Syntax Directed Translation (SDT): S-Attributed vs L-Attributed",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Dec 2024",
            depthLevel: "Attribute Evaluation Order & Semantic Rules",
            relatedTopics: ["Synthesized vs Inherited Attributes", "Annotated Parse Trees"],
            summary: "Syntax Directed Translation associates semantic rules with CFG productions to compute type checking or intermediate code simultaneously during parsing. S-attributed definitions use ONLY synthesized attributes (values computed from child nodes up to parents), evaluated cleanly during bottom-up shift-reduce parsing. L-attributed definitions allow inherited attributes (values passed down from parents or left siblings), evaluated using depth-first left-to-right tree traversals.",
            keyFormulasOrPoints: [
              "Synthesized Attribute: A.val = f( B.val, C.val ) for production A -> B C (Evaluated bottom-up)",
              "Inherited Attribute: B.in = f( A.in, C.val ) where values come from parent A or left sibling C (Evaluated top-down / left-to-right)"
            ]
          }
        ],
        graphData: {
          title: "Parser Power vs Table State Count (Bottom-up Parsers)",
          type: "bar",
          labels: ["LR(0) / SLR(1)", "LALR(1) (Optimal Balance)", "Canonical LR / CLR(1)"],
          datasets: [
            {
              label: "Parsing Power & Grammar Coverage Score",
              data: [55, 88, 100],
              backgroundColor: "#06b6d4"
            },
            {
              label: "Number of States in Parse Table (Memory Size)",
              data: [40, 40, 350],
              backgroundColor: "#f43f5e"
            }
          ]
        }
      },
      {
        unitNumber: 3,
        title: "Type Checking & Runtime Storage Environment",
        definition: "Type Checking ensures semantic safety across operations, while the Runtime Environment organizes stack structures, activation records, and dynamic memory allocation during program execution.",
        coreExplanation: "An Activation Record is pushed onto the stack whenever a procedure is invoked, containing actual parameters, return values, control links, access links, and local variables. Parameter passing schemes include Call by Value (copies data), Call by Reference (passes memory address), Call by Copy-Restore, and Call by Name. Symbol tables store identifiers using Hash Tables with chaining for O(1) average lookup across nested scopes.",
        realWorldUses: "Managing function call stacks and preventing stack overflow errors in C/C++ runtime environments.",
        pyqPattern: {
          weightage: "16 Marks",
          frequentQuestions: [
            "Explain the structure of an Activation Record and runtime storage allocation strategies (Static vs Stack vs Heap) (10 Marks, Dec 2024)",
            "Compare Parameter Passing mechanisms: Call by Value, Call by Reference, and Call by Name with code examples (7 Marks)",
            "Explain Symbol Table organization using hash tables and scope management (7 Marks)"
          ],
          studyPath: "Draw the exact rectangular boxes of an Activation Record (Return Value -> Actual Parameters -> Control Link -> Access Link -> Saved Machine Status -> Local Variables)."
        },
        topics: [
          {
            id: "cd-u3-t1",
            title: "Activation Record Layout & Runtime Storage Allocation Schemes",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in Dec 2024 & Jun 2025",
            depthLevel: "Stack Box Layout Drawing & Allocation Comparison",
            relatedTopics: ["Static vs Stack vs Heap Allocation", "Control Link vs Access Link", "Stack Pointer (SP) vs Frame Pointer (FP)"],
            summary: "When a procedure is called, an Activation Record (Stack Frame) is pushed onto the runtime stack to store state. Static allocation fixes storage at compile time (no recursion support). Stack allocation pushes/pops frames dynamically (supports recursion). Heap allocation allocates variable-size chunks at runtime via malloc/free.",
            keyFormulasOrPoints: [
              "Activation Record Fields Top-to-Bottom: 1) Returned Value, 2) Actual Parameters, 3) Optional Control Link (caller stack frame pointer), 4) Access Link (static parent scope link for non-local variables), 5) Saved Machine Status (PC and registers), 6) Local Data/Variables, 7) Temporary work variables.",
              "Control Link (Dynamic Link): Points directly to the Activation Record of the calling procedure.",
              "Access Link (Static Link): Points directly to the Activation Record of the lexically enclosing procedure to resolve nested variable scopes."
            ]
          },
          {
            id: "cd-u3-t2",
            title: "Parameter Passing Mechanisms: Value, Reference, Copy-Restore & Name",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked across 2024 papers",
            depthLevel: "Code Trace Output Comparison & Memory Address Flow",
            relatedTopics: ["Aliasing Problem in Reference Passing", "Macro Expansion via Call-by-Name"],
            summary: "Parameter passing determines how actual arguments from the caller bind to formal parameters inside a function. Call by Value copies exact values (changes inside function do not affect caller). Call by Reference passes memory addresses (changes directly modify caller variables, causing aliasing). Call by Copy-Restore copies values in upon entry and copies updated values back upon exit. Call by Name re-evaluates argument text dynamically on every reference using thunks.",
            keyFormulasOrPoints: [
              "Trace Rule for Call by Value: Formal parameter gets isolated stack copy. Output of caller variable remains unchanged.",
              "Trace Rule for Call by Reference: Formal parameter points to same exact memory address as actual argument.",
              "Trace Rule for Call by Copy-Restore (Value-Result): If two formal parameters alias the exact same global variable, the final value upon function exit depends strictly on the parameter copy-back order!"
            ]
          },
          {
            id: "cd-u3-t3",
            title: "Symbol Table Organization & Scoping (Hash Table Chaining)",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in May 2024",
            depthLevel: "Hash Table Structure & Scope Stack Management",
            relatedTopics: ["Scope Stack", "Lexical Scoping vs Dynamic Scoping"],
            summary: "A Symbol Table stores information about identifiers (`variables, functions, classes, data types`) across all 6 compiler phases. High-performance compilers implement symbol tables using Hash Tables with linked-list collision chaining to achieve O(1) average lookup speed. Nested scopes (`{ ... }`) are tracked using a linked stack of symbol tables.",
            keyFormulasOrPoints: [
              "Lookup Rule across Nested Scopes: Search the local scope hash table first. If not found, traverse static access links upward to parent scopes until found or global scope is reached."
            ]
          }
        ],
        graphData: {
          title: "Memory Access Speed vs Size: Storage Organization",
          type: "line",
          labels: ["CPU Registers", "Stack Storage (Activation Records)", "Heap Memory (Dynamic Allocation)"],
          datasets: [
            {
              label: "Lookup Speed (Relative 100 = Fastest)",
              data: [100, 75, 20],
              borderColor: "#10b981",
              tension: 0.2
            }
          ]
        }
      },
      {
        unitNumber: 4,
        title: "Intermediate Code Generation (ICG) & DAGs",
        definition: "Intermediate Code is a machine-independent representation (like Three-Address Code or Quadruples) that decouples front-end parsing from back-end hardware generation.",
        coreExplanation: "Three-Address Code (3AC) uses instructions of the form x = y op z with at most one operator on the right side. It is stored using Quadruples (op, arg1, arg2, result), Triples (op, arg1, arg2 relying on position indices), or Indirect Triples. Directed Acyclic Graphs (DAGs) represent basic blocks where common subexpressions are shared as single nodes to eliminate redundant computation immediately.",
        realWorldUses: "LLVM IR (Intermediate Representation) is the exact industry implementation of 3AC that allows Clang to compile to both x86, ARM, and Apple Silicon seamlessly.",
        pyqPattern: {
          weightage: "18 Marks",
          frequentQuestions: [
            "Translate a given high-level expression into Three-Address Code (3AC) and represent it using Quadruples, Triples, and Indirect Triples (10 Marks, May 2024 & Jun 2025)",
            "Construct a Directed Acyclic Graph (DAG) for a basic block and identify common subexpressions (7 Marks)",
            "Explain Back-patching mechanism for Boolean expressions and flow-of-control statements (7 Marks)"
          ],
          studyPath: "Practice converting an arithmetic expression like a + a * (b - c) + (b - c) * d into Three-Address Code and drawing its DAG."
        },
        topics: [
          {
            id: "cd-u4-t1",
            title: "Three-Address Code (3AC): Quadruples, Triples & Indirect Triples",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "3 times across 2024 & 2025 (Guaranteed 10 Marks)",
            depthLevel: "Table Conversion & Temporary Variable Generation",
            relatedTopics: ["Static Single Assignment (SSA)", "Abstract Syntax Tree vs 3AC"],
            summary: "Three-Address Code simplifies complex expressions so that at most one operator appears on the right-hand side, matching basic hardware arithmetic. Quadruples explicitly allocate temporary variables in a 4-field structure `(Operator, Arg1, Arg2, Result)`. Triples eliminate temporary names by using positional array indices `(Operator, Arg1, Arg2)`. Indirect Triples use an array of pointers to Triples, making code reorganization during optimization extremely fast without shifting table indices.",
            keyFormulasOrPoints: [
              "3AC Form: t1 = b - c; t2 = a * t1; t3 = t1 * d; t4 = a + t2; t5 = t4 + t3",
              "Quadruple Structure: Record with fields (op, arg1, arg2, result) -> Example: (*, a, t1, t2)",
              "Triple Structure: Record with fields (op, arg1, arg2) where temporary results are referenced by table index -> Example: (0) -, b, c; (1) *, a, (0)"
            ]
          },
          {
            id: "cd-u4-t2",
            title: "Directed Acyclic Graphs (DAG) for Basic Block Optimization",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in Dec 2024 & Jun 2025",
            depthLevel: "Step-by-Step Node Merging Diagram",
            relatedTopics: ["Basic Blocks & Flow Graphs", "Common Subexpression Elimination (CSE)"],
            summary: "A DAG represents the expressions inside a basic block where leaves are initial variables and interior nodes represent operations. Whenever a new expression `B op C` is evaluated, the compiler checks if a node with operator `op` and children `B` and `C` already exists in the DAG. If found, the existing node pointer is reused, instantly eliminating redundant common subexpressions.",
            keyFormulasOrPoints: [
              "DAG Construction Algorithm: For `x = y op z`, if node N with operator `op` and children `Node(y)` and `Node(z)` exists, attach label `x` to N. Otherwise, create a new node N and attach label `x`.",
              "Result: Reduces expression `a + a*(b-c) + (b-c)*d` from 8 operations down to 5 operations automatically."
            ]
          },
          {
            id: "cd-u4-t3",
            title: "Backpatching for Boolean Expressions and Control Flow (`if/while`)",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in May 2024",
            depthLevel: "True/False Jump List Management",
            relatedTopics: ["Short-Circuit Evaluation of AND/OR", "Target Jump Labels"],
            summary: "When generating intermediate jumps for `if (A || B && C) goto L`, the target target addresses of conditional jumps are often unknown until the entire statement block is parsed. Backpatching constructs lists of incomplete jump instruction offsets (`truelist` and `falselist`) and fills in the target addresses later as soon as the target label position is discovered.",
            keyFormulasOrPoints: [
              "makelist(i): Creates a new jump list containing instruction index i.",
              "merge(p1, p2): Concatenates two lists of jump instructions into a single unified list.",
              "backpatch(p, i): Inserts target instruction index i as the jump target into every instruction offset listed in list p."
            ]
          }
        ],
        graphData: {
          title: "Instruction Count Reduction via DAG Construction",
          type: "bar",
          labels: ["Raw Three-Address Code Instructions", "Optimized DAG Instructions (Common Subexpressions Merged)"],
          datasets: [
            {
              label: "Number of Operations for Expression: a+a*(b-c)+(b-c)*d",
              data: [8, 5],
              backgroundColor: ["#f59e0b", "#10b981"]
            }
          ]
        }
      },
      {
        unitNumber: 5,
        title: "Code Optimization & Peephole Transformations",
        definition: "Code Optimization improves runtime efficiency and reduces binary size without altering the semantic correctness or behavior of the original source code.",
        coreExplanation: "Optimization occurs at local (basic blocks), loop, and global levels. Loop optimizations include Loop Invariant Code Motion (moving constant calculations out of the loop), Loop Unrolling (reducing branch overhead), and Induction Variable Elimination. Peephole optimization inspects short sequences of target instructions inside a small sliding window to replace them with faster equivalents (e.g. replacing x = x * 2 with shift left x << 1).",
        realWorldUses: "The -O2 and -O3 optimization flags in GCC and Clang compilers.",
        pyqPattern: {
          weightage: "18 Marks",
          frequentQuestions: [
            "Explain Loop Optimizations: Loop Invariant Code Motion, Induction Variable Elimination, and Loop Unrolling with examples (10 Marks, Dec 2024)",
            "Explain Peephole Optimization and its transformations (Redundant instruction elimination, Algebraic simplifications) (7 Marks)",
            "Explain Global Data Flow Analysis and reaching definitions (7 Marks)"
          ],
          studyPath: "Memorize the 4 classic transformations of Peephole optimization with one line of assembly code before/after for each."
        },
        topics: [
          {
            id: "cd-u5-t1",
            title: "Loop Optimizations: Code Motion, Induction Variables & Unrolling",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in Dec 2024 & Jun 2025",
            depthLevel: "Before/After Code Examples & Execution Time Analysis",
            relatedTopics: ["Dominators & Natural Loops", "Strength Reduction"],
            summary: "Loops account for over 80% of program execution time (`80/20 Rule`). Loop Invariant Code Motion detects calculations whose operands do not change inside the loop (`e.g., x = y + z`) and hoists them outside before the loop header. Induction Variable Elimination detects variables that step in lockstep (`e.g., i = i + 1` and `t = i * 4`) and replaces expensive multiplications with cheaper additions (`Strength Reduction`). Loop Unrolling duplicates loop body instructions to slash branch test overhead.",
            keyFormulasOrPoints: [
              "Code Motion Example: `while (i <= 1000) { a = sin(x)*cos(y); i++; }` -> Hoist `a = sin(x)*cos(y)` right before the `while` loop!",
              "Strength Reduction Example: Replace multiplication `t = i * 4` inside loop with cheap addition `t = t + 4`.",
              "Loop Unrolling: Replacing 100 single iterations with 25 iterations containing 4 consecutive body copies cuts loop branch checks by 75%."
            ]
          },
          {
            id: "cd-u5-t2",
            title: "Peephole Optimization: Sliding Window Instruction Transformations",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in May 2024",
            depthLevel: "Assembly Instruction Replacement Table",
            relatedTopics: ["Redundant Load/Store Elimination", "Algebraic Simplifications"],
            summary: "Peephole optimization inspects a short sliding window (`peephole`) of 2 to 5 consecutive target assembly instructions and replaces inefficient patterns with faster, shorter machine equivalents without global data flow overhead.",
            keyFormulasOrPoints: [
              "1. Redundant Load/Store Elimination: If code emits `MOV R0, x` followed by `MOV x, R0`, delete the second instruction entirely.",
              "2. Algebraic Simplification & Strength Reduction: Replace `x = x * 1` or `x = x + 0` with nothing. Replace `x = x * 2` with fast bit-shift `x = x << 1` or `x = x + x`.",
              "3. Flow-of-Control Optimization: Replace jumps to jumps (`JMP L1` where `L1: JMP L2`) directly with a single jump `JMP L2`."
            ]
          },
          {
            id: "cd-u5-t3",
            title: "Global Data Flow Analysis & Reaching Definitions Equations",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Dec 2024",
            depthLevel: "GEN/KILL Equations & Bit-Vector Iteration",
            relatedTopics: ["Live Variable Analysis", "Available Expressions"],
            summary: "Global data flow analysis collects information across the entire control flow graph (CFG) to enable cross-block optimizations. A definition `d: x = y + z` reaches a point `p` if there exists a path from `d` to `p` where variable `x` is not redefined (`not killed`).",
            keyFormulasOrPoints: [
              "GEN[B]: Set of definitions generated inside block B that reach the end of B.",
              "KILL[B]: Set of all definitions outside B that define variables redefined inside B.",
              "Data Flow Transfer Equations: IN[B] = Union over all predecessors P of OUT[P]. OUT[B] = GEN[B] Union ( IN[B] - KILL[B] )"
            ]
          }
        ],
        graphData: {
          title: "Execution Time Reduction across Compiler Flags (-O0 vs -O3)",
          type: "line",
          labels: ["-O0 (No Optimization)", "-O1 (Local)", "-O2 (Loop + Global)", "-O3 (Aggressive Unrolling)"],
          datasets: [
            {
              label: "Runtime Duration (Seconds) on Benchmark Suite",
              data: [14.5, 9.2, 5.4, 4.1],
              borderColor: "#10b981",
              backgroundColor: "rgba(16, 185, 129, 0.15)",
              tension: 0.3
            }
          ]
        }
      }
    ]
  },
  {
    id: "m3",
    title: "Mathematics 3 (M3)",
    code: "BT-301 / BT-401",
    color: "#f59e0b",
    accentBadge: "badge-amber",
    position: [-35, 0, 0], // 3D World coordinates for this Zone
    description: "Numerical root finding, numerical integration, differential equations, transform calculus, and probability.",
    units: [
      {
        unitNumber: 1,
        title: "Numerical Methods 1: Roots of Equations & Interpolation",
        definition: "Numerical root-finding methods iteratively approximate solutions for non-linear algebraic and transcendental equations where analytical formulas fail.",
        coreExplanation: "Bisection method brackets roots by halving intervals based on sign changes (slow linear convergence, guaranteed to converge). Newton-Raphson method uses tangents x_(n+1) = x_n - f(x_n)/f'(x_n) for quadratic quadratic convergence rate. For interpolation across tabulated points, Newton's Forward/Backward differences apply for equal intervals, while Lagrange's interpolation formula handles unequal intervals seamlessly.",
        realWorldUses: "Solving aerodynamic equation roots in CAD software and financial option pricing models.",
        pyqPattern: {
          weightage: "20 Marks (Guaranteed High-Yield Numerical Problem!)",
          frequentQuestions: [
            "Find the real root of x^3 - 2x - 5 = 0 using Newton-Raphson method correct to 3 decimal places (10 Marks, Dec 2024 & Jun 2025)",
            "Apply Lagrange's interpolation formula to find f(x) for unequal data points (10 Marks)",
            "Explain convergence rate comparison between Bisection, Regula-Falsi, and Newton-Raphson methods (7 Marks)"
          ],
          studyPath: "Write down the Newton-Raphson iteration formula clearly. Practice doing 3 iterations with a scientific calculator—it is 10 free guaranteed passing marks every semester!"
        },
        topics: [
          {
            id: "m3-u1-t1",
            title: "Newton-Raphson Method vs Bisection Method (Order of Convergence)",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "4 times across 2024 & 2025 (Guaranteed 10 Marks)",
            depthLevel: "Numerical Calculator Iteration Table & Derivation",
            relatedTopics: ["Regula-Falsi (False Position)", "Secant Method", "Condition for Convergence: |f(x)*f''(x)| < [f'(x)]^2"],
            summary: "Bisection method halves interval [a, b] repeatedly where f(a)*f(b) < 0 with guaranteed linear convergence (order p = 1). Newton-Raphson approximates roots by tracing tangents with quadratic convergence rate (order p = 2), doubling decimal accuracy every iteration.",
            keyFormulasOrPoints: [
              "Newton-Raphson Iteration Formula: x_{n+1} = x_n - [ f(x_n) / f'(x_n) ]",
              "Bisection Midpoint Formula: x_m = (a + b) / 2. If f(a)*f(x_m) < 0, new root is in [a, x_m], else in [x_m, b].",
              "Order of Convergence: Bisection = 1 (Linear), Regula-Falsi = 1 (Linear), Secant = 1.618 (Golden ratio), Newton-Raphson = 2 (Quadratic)"
            ]
          },
          {
            id: "m3-u1-t2",
            title: "Lagrange's Interpolation Formula for Unequal Intervals",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in Dec 2024 & Jun 2025 (10 Marks)",
            depthLevel: "Exact Polynomial Formula & Calculator Numerical",
            relatedTopics: ["Newton's Divided Difference Formula", "Interpolation vs Extrapolation"],
            summary: "When given n+1 data points (x_0, y_0), (x_1, y_1), ..., (x_n, y_n) where interval steps x_i - x_{i-1} are NOT equal, Lagrange's interpolation constructs an n-th degree polynomial without requiring difference tables.",
            keyFormulasOrPoints: [
              "Lagrange Formula for 3 points: y(x) = [ ((x-x1)(x-x2)) / ((x0-x1)(x0-x2)) ] * y0 + [ ((x-x0)(x-x2)) / ((x1-x0)(x1-x2)) ] * y1 + [ ((x-x0)(x-x1)) / ((x2-x0)(x2-x1)) ] * y2"
            ]
          },
          {
            id: "m3-u1-t3",
            title: "Newton's Forward & Backward Difference Interpolation (Equal Intervals)",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in May 2024",
            depthLevel: "Forward/Backward Difference Table Construction",
            relatedTopics: ["Shift Operator E", "Forward Difference Operator Delta", "Backward Difference Operator Nabla"],
            summary: "When data points have equal step size h (`x_i - x_{i-1} = h`), difference tables compute high-accuracy polynomials rapidly. Use Forward difference when evaluating near the top of the table (x near x_0), and Backward difference when evaluating near the bottom of the table (x near x_n).",
            keyFormulasOrPoints: [
              "Forward Interpolation: y(u) = y0 + u * Delta(y0) + [u(u-1)/2!] * Delta^2(y0) + [u(u-1)(u-2)/3!] * Delta^3(y0), where u = (x - x0) / h",
              "Backward Interpolation: y(v) = yn + v * Nabla(yn) + [v(v+1)/2!] * Nabla^2(yn) + [v(v+1)(v+2)/3!] * Nabla^3(yn), where v = (x - xn) / h"
            ]
          }
        ],
        graphData: {
          title: "Convergence Speed: Error Reduction per Iteration Step",
          type: "line",
          labels: ["Iter 1", "Iter 2", "Iter 3", "Iter 4", "Iter 5"],
          datasets: [
            {
              label: "Bisection Method Error",
              data: [0.5, 0.25, 0.125, 0.062, 0.031],
              borderColor: "#f43f5e",
              tension: 0.2
            },
            {
              label: "Newton-Raphson Quadratic Convergence Error",
              data: [0.3, 0.04, 0.0008, 0.0000003, 0],
              borderColor: "#f59e0b",
              tension: 0.2
            }
          ]
        }
      },
      {
        unitNumber: 2,
        title: "Numerical Methods 2: Integration & Simultaneous Linear Equations",
        definition: "Numerical integration computes definite integrals across data curves, while numerical linear algebra solves systems of equations Ax = b.",
        coreExplanation: "Simpson's 1/3rd rule fits second-order parabolas across pairs of subintervals (requiring an even number of intervals n), giving high accuracy. For simultaneous equations, exact direct methods include Gauss Elimination and Gauss-Jordan, while iterative methods like Gauss-Seidel update variable estimates continuously within the same iteration step for fast diagonal convergence.",
        realWorldUses: "Computing structural stress loads across finite element grids in engineering simulations.",
        pyqPattern: {
          weightage: "20 Marks",
          frequentQuestions: [
            "Evaluate the integral from 0 to 1 of 1/(1+x^2) dx using Simpson's 1/3rd and 3/8th rule with n=6 (10 Marks, Jun 2025)",
            "Solve the system of linear equations using Gauss-Seidel iterative method up to 4 iterations (10 Marks, Dec 2024)"
          ],
          studyPath: "Memorize Simpson's 1/3 formula: (h/3) * [ (y0 + yn) + 4*(y1 + y3 + ...) + 2*(y2 + y4 + ...) ]. Ensure your calculator is set accurately when checking against pi/4!"
        },
        topics: [
          {
            id: "m3-u2-t1",
            title: "Simpson's 1/3rd vs Simpson's 3/8th vs Trapezoidal Integration Rules",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked across all recent papers (Guaranteed 10 Marks)",
            depthLevel: "Exact Integration Formulas & Error Term Analysis",
            relatedTopics: ["Composite Integration", "Quadrature Rules", "Step Size h Calculation"],
            summary: "Numerical integration approximates definite integrals Integral from a to b of f(x) dx by dividing interval [a, b] into n subintervals of step size h = (b - a) / n. Trapezoidal fits straight lines across points. Simpson's 1/3 fits quadratic parabolas (`requires n to be EVEN`). Simpson's 3/8 fits cubic curves (`requires n to be MULTIPLE OF 3`).",
            keyFormulasOrPoints: [
              "Trapezoidal Rule: I = (h / 2) * [ (y0 + yn) + 2 * (y1 + y2 + ... + yn-1) ]",
              "Simpson's 1/3 Rule (n is EVEN): I = (h / 3) * [ (y0 + yn) + 4 * (y1 + y3 + y5 + ...) + 2 * (y2 + y4 + y6 + ...) ]",
              "Simpson's 3/8 Rule (n is multiple of 3): I = (3h / 8) * [ (y0 + yn) + 3 * (y1 + y2 + y4 + y5 + ...) + 2 * (y3 + y6 + ...) ]"
            ]
          },
          {
            id: "m3-u2-t2",
            title: "Gauss-Seidel Iterative Method for Linear Systems Ax = b",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in Dec 2024 & May 2024",
            depthLevel: "4-Iteration Step-by-Step Calculator Solution",
            relatedTopics: ["Gauss-Jacobi Iteration", "Strictly Diagonally Dominant Matrix Condition"],
            summary: "Gauss-Seidel solves simultaneous linear equations iteratively. Unlike Jacobi iteration which waits until the end of the round to update variables, Gauss-Seidel uses the most recently computed variable value immediately within the same iteration step, accelerating convergence speed by 2x.",
            keyFormulasOrPoints: [
              "Convergence Condition: The coefficient matrix A must be Strictly Diagonally Dominant (|a_ii| > sum of |a_ij| for all j != i across every row). Rearrange rows first if needed!",
              "Gauss-Seidel Update Equations for 3x3 system: x_{k+1} = (1/a11) * [ b1 - a12*y_k - a13*z_k ]; y_{k+1} = (1/a22) * [ b2 - a21*x_{k+1} - a23*z_k ]; z_{k+1} = (1/a33) * [ b3 - a31*x_{k+1} - a32*y_{k+1} ]"
            ]
          },
          {
            id: "m3-u2-t3",
            title: "Direct Methods: Gauss Elimination vs Gauss-Jordan Reduction",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Jun 2025",
            depthLevel: "Row Echelon Matrix Transformation",
            relatedTopics: ["LU Decomposition / Crout's Method", "Pivoting Strategy"],
            summary: "Gauss Elimination applies elementary row operations to transform augmented matrix [A | b] into Upper Triangular Echelon form, followed by backward substitution. Gauss-Jordan reduction goes further, reducing [A | b] all the way to diagonal Identity form [I | x], directly producing the solution roots without backward substitution.",
            keyFormulasOrPoints: [
              "Partial Pivoting: Before eliminating row k, swap row k with the row containing the largest absolute pivot entry |a_ik| below it to avoid division by zero and round-off errors."
            ]
          }
        ],
        graphData: {
          title: "Integration Error vs Number of Intervals (n)",
          type: "bar",
          labels: ["Trapezoidal Rule (n=4)", "Trapezoidal Rule (n=8)", "Simpson's 1/3 Rule (n=4)", "Simpson's 1/3 Rule (n=8)"],
          datasets: [
            {
              label: "Absolute Error Deviation from Exact Integral",
              data: [0.015, 0.0038, 0.0001, 0.000008],
              backgroundColor: ["#f43f5e", "#fbbf24", "#6366f1", "#10b981"]
            }
          ]
        }
      },
      {
        unitNumber: 3,
        title: "Differential Equations (Runge-Kutta & PDEs)",
        definition: "Numerical methods for Ordinary Differential Equations (ODEs) and Partial Differential Equations (PDEs) simulate dynamic rate-of-change systems step by step.",
        coreExplanation: "Runge-Kutta 4th Order (`RK4`) is the gold standard ODE solver, evaluating slopes at four weighted points (k1, k2, k3, k4) within each step size h: y_(n+1) = y_n + (1/6)*(k1 + 2*k2 + 2*k3 + k4). For PDEs, Crank-Nicholson method is an implicit finite difference scheme for one-dimensional heat equations that is unconditionally stable for all time step ratios.",
        realWorldUses: "Simulating spacecraft orbital mechanics, weather forecasting heat diffusion, and electrical circuit transient responses.",
        pyqPattern: {
          weightage: "22 Marks (Top High-Scoring Unit!)",
          frequentQuestions: [
            "Use Runge-Kutta method of 4th order to solve dy/dx = x + y^2 for y(0.2) given y(0) = 1 and h=0.1 (10-14 Marks, Dec 2024 & Jun 2025)",
            "Explain Taylor series method vs Euler / Modified Euler method (7 Marks)",
            "Solve one-dimensional heat equation using Crank-Nicholson finite difference method (10 Marks)"
          ],
          studyPath: "THE RK4 FORMULA IS GOLD: Write out k1 = h*f(x, y), k2 = h*f(x+h/2, y+k1/2), k3 = h*f(x+h/2, y+k2/2), k4 = h*f(x+h, y+k3) perfectly."
        },
        topics: [
          {
            id: "m3-u3-t1",
            title: "Runge-Kutta 4th Order (`RK4`) Method for Ordinary Differential Equations",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked across every single examination (Guaranteed 10-14 Marks)",
            depthLevel: "Exact 4-Slope Computation & Step Table Execution",
            relatedTopics: ["Euler's Method", "Modified Euler / Heun's Method", "Taylor Series Expansion Method"],
            summary: "To solve initial value problem dy/dx = f(x, y) with y(x0) = y0 across step size h, RK4 evaluates four weighted slope approximations (`k1, k2, k3, k4`) across the step interval, achieving fourth-order accuracy O(h^4) without requiring derivative calculations.",
            keyFormulasOrPoints: [
              "k1 = h * f(x_n, y_n) -> Slope right at the start of the step",
              "k2 = h * f(x_n + h/2, y_n + k1/2) -> Slope at midpoint estimated using k1",
              "k3 = h * f(x_n + h/2, y_n + k2/2) -> Refined slope at midpoint estimated using k2",
              "k4 = h * f(x_n + h, y_n + k3) -> Slope right at the end of the step estimated using k3",
              "Final Step Update Formula: y_{n+1} = y_n + (1 / 6) * [ k1 + 2 * k2 + 2 * k3 + k4 ]"
            ]
          },
          {
            id: "m3-u3-t2",
            title: "Euler's Method & Modified Euler Method (Heun's Predictor-Corrector)",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in May 2024",
            depthLevel: "Predictor-Corrector Loop Convergence",
            relatedTopics: ["Milne's Predictor-Corrector Method", "Adams-Bashforth Method"],
            summary: "Euler's method approximates slopes strictly at the starting point `y_{n+1} = y_n + h * f(x_n, y_n)`, which causes severe cumulative drift error. Modified Euler applies a Predictor-Corrector loop: first predicting `y^{(0)}_{n+1} = y_n + h * f(x_n, y_n)`, and then correcting iteratively using the average slope between start and predicted endpoints.",
            keyFormulasOrPoints: [
              "Modified Euler Corrector Formula: y^{(k+1)}_{n+1} = y_n + (h / 2) * [ f(x_n, y_n) + f(x_{n+1}, y^{(k)}_{n+1}) ] until decimal places stabilize."
            ]
          },
          {
            id: "m3-u3-t3",
            title: "Partial Differential Equations (PDE): Crank-Nicholson Finite Difference",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Dec 2024",
            depthLevel: "Stencil Diagram & Heat Diffusion Grid Equations",
            relatedTopics: ["Explicit vs Implicit Finite Difference Schemes", "Mesh Ratio r = k / (h^2)"],
            summary: "To solve one-dimensional heat conduction equation du/dt = c^2 * (d^2 u / dx^2), explicit finite difference is unstable unless mesh ratio `r = k / h^2 <= 0.5`. Crank-Nicholson averages explicit and implicit spatial second derivatives at time level j and j+1, creating an unconditionally stable scheme.",
            keyFormulasOrPoints: [
              "Crank-Nicholson Stencil Equation for r = 1/2: -u_{i-1, j+1} + 4 * u_{i, j+1} - u_{i+1, j+1} = u_{i-1, j} + u_{i+1, j}"
            ]
          }
        ],
        graphData: {
          title: "Accuracy Comparison: Euler vs Runge-Kutta 4th Order (RK4)",
          type: "line",
          labels: ["x=0.0", "x=0.1", "x=0.2", "x=0.3", "x=0.4"],
          datasets: [
            {
              label: "Exact Analytical Curve",
              data: [1.0, 1.11, 1.25, 1.43, 1.66],
              borderColor: "#10b981",
              tension: 0.3
            },
            {
              label: "Euler Method (Drifts Away)",
              data: [1.0, 1.10, 1.21, 1.35, 1.52],
              borderColor: "#f43f5e",
              tension: 0.3
            },
            {
              label: "RK4 Method (Matches Exact)",
              data: [1.0, 1.11, 1.25, 1.43, 1.66],
              borderColor: "#f59e0b",
              tension: 0.3
            }
          ]
        }
      },
      {
        unitNumber: 4,
        title: "Transform Calculus (Laplace & Fourier Transforms)",
        definition: "Integral transforms convert complex differential equations from the time domain (t) into algebraic equations in the frequency/complex domain (s).",
        coreExplanation: "The Laplace Transform L{f(t)} = integral from 0 to infinity of e^(-st) f(t) dt converts derivatives into polynomial multiplications by s. Key properties include first shifting theorem L{e^(at) f(t)} = F(s-a) and Convolution theorem. Once algebraic manipulations are complete, inverse Laplace transforms restore the solution back to the time domain.",
        realWorldUses: "Control engineering (stability of robotic arms and flight autopilots) and signal processing.",
        pyqPattern: {
          weightage: "18 Marks",
          frequentQuestions: [
            "Find the Laplace transform of periodic functions and shifting properties (7 Marks, May 2024)",
            "Use Convolution theorem to find the inverse Laplace transform of 1 / [ (s^2 + a^2)^2 ] (10 Marks, Jun 2025)",
            "Solve linear ordinary differential equations using Laplace transform method (10 Marks)"
          ],
          studyPath: "Memorize the standard Laplace table: L{1} = 1/s, L{t^n} = n!/s^(n+1), L{sin at} = a/(s^2+a^2), L{cos at} = s/(s^2+a^2)."
        },
        topics: [
          {
            id: "m3-u4-t1",
            title: "Standard Laplace Transform Table & First/Second Shifting Theorems",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in every semester",
            depthLevel: "Exact Transform Formulas & Shifting Algebra",
            relatedTopics: ["Laplace of Derivatives L{f'(t)}", "Laplace of Integrals"],
            summary: "Laplace transforms convert calculus operations in time `t` into simple algebraic manipulations in complex frequency domain `s`. The First Shifting Theorem shifts frequency `s -> s - a` whenever function `f(t)` is multiplied by exponential `e^(at)`.",
            keyFormulasOrPoints: [
              "Core Laplace Table: L{1} = 1/s; L{t^n} = n! / s^(n+1); L{e^(at)} = 1 / (s - a); L{sin at} = a / (s^2 + a^2); L{cos at} = s / (s^2 + a^2)",
              "First Shifting Theorem: If L{f(t)} = F(s), then L{ e^(at) * f(t) } = F(s - a). Example: L{ e^(3t) * sin(2t) } = 2 / [ (s-3)^2 + 4 ]",
              "Laplace of Derivative: L{ f'(t) } = s * F(s) - f(0); L{ f''(t) } = s^2 * F(s) - s * f(0) - f'(0)"
            ]
          },
          {
            id: "m3-u4-t2",
            title: "Inverse Laplace Transform via Convolution Theorem",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in Jun 2025 & Dec 2024 (10 Marks)",
            depthLevel: "Exact Integral Evaluation of Convolution product",
            relatedTopics: ["Partial Fraction Decomposition", "Heaviside Expansion Formula"],
            summary: "When finding the inverse Laplace transform of a product of two frequency functions `F(s) * G(s)`, the Convolution Theorem allows evaluating a definite integral of their time-domain inverses `f(t)` and `g(t)` over dummy variable `u`.",
            keyFormulasOrPoints: [
              "Convolution Theorem: L^-1 { F(s) * G(s) } = integral from 0 to t of f(u) * g(t - u) du, where f(t) = L^-1{F(s)} and g(t) = L^-1{G(s)}",
              "Example PYQ: Find L^-1 { s / (s^2 + a^2)^2 } using Convolution where F(s) = s/(s^2+a^2) -> cos(at) and G(s) = 1/(s^2+a^2) -> (1/a)sin(at)."
            ]
          },
          {
            id: "m3-u4-t3",
            title: "Solving Linear Ordinary Differential Equations using Laplace",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in May 2024",
            depthLevel: "Full Differential to Algebraic Transformation Flow",
            relatedTopics: ["Initial Value Boundary Conditions", "System of Coupled ODEs"],
            summary: "To solve second-order differential equations `y'' + p*y' + q*y = r(t)` with initial conditions `y(0) = y0, y'(0) = y1`, take the Laplace transform of both sides to convert derivatives directly into algebraic expressions of `Y(s)`, solve algebraically for `Y(s)`, and take inverse Laplace `L^-1{Y(s)}` to get exact `y(t)`.",
            keyFormulasOrPoints: [
              "Step 1: Apply L{y''} + p*L{y'} + q*L{y} = L{r(t)} -> [ s^2*Y(s) - s*y0 - y1 ] + p*[ s*Y(s) - y0 ] + q*Y(s) = R(s)",
              "Step 2: Factor out Y(s) and apply Partial Fraction Decomposition before computing L^-1."
            ]
          }
        ],
        graphData: {
          title: "Domain Transformation: Time Domain vs Frequency Domain (s)",
          type: "bar",
          labels: ["Time Domain Differential Equation (Calculus)", "Laplace Frequency Domain (Simple Algebra)"],
          datasets: [
            {
              label: "Complexity of Solving Response System",
              data: [90, 25],
              backgroundColor: ["#f43f5e", "#f59e0b"]
            }
          ]
        }
      },
      {
        unitNumber: 5,
        title: "Concept of Probability & Discrete/Continuous Distributions",
        definition: "Probability models measure uncertainty and randomness across discrete counts (PMF) and continuous curves (PDF).",
        coreExplanation: "Binomial distribution models n independent Bernoulli trials with probability p: P(X=x) = nCx * p^x * q^(n-x). Poisson distribution models rare events occurring over continuous time intervals with average rate lambda: P(X=x) = (e^-lambda * lambda^x) / x!. Normal (Gaussian) distribution is the symmetrical bell curve completely defined by mean (mu) and standard deviation (sigma), where 68-95-99.7% of data falls within 1, 2, and 3 standard deviations.",
        realWorldUses: "Quality control defect estimation (Poisson), financial stock risk modeling (Normal), and AB testing.",
        pyqPattern: {
          weightage: "18 Marks",
          frequentQuestions: [
            "Poisson & Binomial numericals: Calculate probability of exactly x occurrences given average rate or trial probability (10 Marks, Dec 2024)",
            "Normal distribution problem using standard normal Z-table (Z = (X - mu)/sigma) (10 Marks, Jun 2025)",
            "Explain Probability Mass Function (PMF) vs Probability Density Function (PDF) (7 Marks)"
          ],
          studyPath: "Know the difference: Binomial has fixed number of trials n. Poisson has rare events with rate lambda. Normal requires converting X to Z score: Z = (X - mu)/sigma."
        },
        topics: [
          {
            id: "m3-u5-t1",
            title: "Binomial vs Poisson Discrete Probability Distributions (PMF)",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked across 2024 & 2025 (Guaranteed 10 Marks)",
            depthLevel: "Exact PMF Formulas & Mean/Variance Relations",
            relatedTopics: ["Bernoulli Trials", "Poisson Approximation to Binomial when n->infinity and p->0"],
            summary: "Binomial distribution computes exact probabilities for counting successes `x` out of a fixed `n` trials with constant success probability `p`. Poisson distribution handles rare events occurring across time or space intervals where average rate `lambda` is known.",
            keyFormulasOrPoints: [
              "Binomial PMF: P(X = x) = nCx * p^x * (1 - p)^(n - x). Mean mu = n * p; Variance sigma^2 = n * p * q",
              "Poisson PMF: P(X = x) = [ e^(-lambda) * lambda^x ] / x!. Unique property: Mean mu = Variance sigma^2 = lambda",
              "Poisson is limiting case of Binomial when trial count n >= 50 and probability p <= 0.1 (`lambda = n * p`)."
            ]
          },
          {
            id: "m3-u5-t2",
            title: "Normal (Gaussian) Continuous Distribution & Z-Score Area Table",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in Jun 2025 & May 2024",
            depthLevel: "Z-Score Transformation & Standard Normal Table Lookups",
            relatedTopics: ["Probability Density Function (PDF)", "Empirical 68-95-99.7 Rule"],
            summary: "The Normal distribution is the continuous bell-shaped curve governed by mean `mu` and standard deviation `sigma`. To evaluate probabilities `P(X1 < X < X2)` without complex exponential integration, convert raw variable `X` into Standard Normal Z-scores where mean is 0 and standard deviation is 1.",
            keyFormulasOrPoints: [
              "Z-Score Transformation Formula: Z = (X - mu) / sigma",
              "Standard Normal PDF: f(z) = ( 1 / sqrt(2 * pi) ) * e^( -z^2 / 2 )",
              "Empirical Rule: P(-1 < Z < 1) = 68.27%; P(-2 < Z < 2) = 95.45%; P(-3 < Z < 3) = 99.73%"
            ]
          },
          {
            id: "m3-u5-t3",
            title: "Probability Mass Function (PMF) vs Probability Density Function (PDF)",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Dec 2024",
            depthLevel: "Discrete Summation vs Continuous Definite Integral Rules",
            relatedTopics: ["Cumulative Distribution Function (CDF)", "Expected Value E[X] and Variance Var(X)"],
            summary: "PMF assigns exact probability to individual discrete counts `P(X = x_i)`. PDF describes relative density for continuous variables where probability at any exact single point is zero `P(X = c) = 0`, and probabilities are evaluated by integrating area under the curve across intervals.",
            keyFormulasOrPoints: [
              "PMF Validity Conditions: p(x_i) >= 0 for all i, and Sum over all i of p(x_i) = 1",
              "PDF Validity Conditions: f(x) >= 0 for all x, and Integral from -infinity to +infinity of f(x) dx = 1",
              "Expected Value E[X]: Discrete = Sum of [ x_i * p(x_i) ]; Continuous = Integral of [ x * f(x) dx ]"
            ]
          }
        ],
        graphData: {
          title: "Normal Gaussian Bell Curve (68 - 95 - 99.7 Rule)",
          type: "line",
          labels: ["-3σ", "-2σ", "-1σ", "Mean (μ)", "+1σ", "+2σ", "+3σ"],
          datasets: [
            {
              label: "Probability Density Function Curve",
              data: [0.4, 5.4, 24.2, 39.9, 24.2, 5.4, 0.4],
              borderColor: "#f59e0b",
              backgroundColor: "rgba(245, 158, 11, 0.2)",
              tension: 0.4
            }
          ]
        }
      }
    ]
  },
  {
    id: "pm",
    title: "Project Management (PM)",
    code: "CS-604B",
    color: "#f43f5e",
    accentBadge: "badge-rose",
    position: [0, 0, 0], // Center hub or special sector
    description: "Software engineering economics, modern management lifecycles, and agile execution metrics.",
    units: [
      {
        unitNumber: 1,
        title: "Conventional Software Management & Economics Evolution",
        definition: "Software economics analyzes cost, schedule, and quality trade-offs across conventional waterfall versus modern iterative approaches.",
        coreExplanation: "Conventional software management suffered from late risk resolution, excessive paper specifications, and adversarial contractor-customer relationships. Improving software economics requires: 1) Reducing product size through reuse and Object-Oriented architecture, 2) Improving software processes via iterative lifecycles, 3) Team effectiveness, and 4) Automation through comprehensive software development environments (IDEs, CI/CD).",
        realWorldUses: "Managing multi-million dollar software engineering organizations and delivering SaaS products on time and within budget.",
        pyqPattern: {
          weightage: "20 Marks",
          frequentQuestions: [
            "Explain the principles of modern software management and compare them with conventional waterfall (10 Marks, Dec 2024 & May 2024)",
            "Explain how to improve software economics (reducing product size, process improvements, automation) (10 Marks)"
          ],
          studyPath: "Memorize the 5 key top-level principles of modern software management: architecture first, iterative development, continuous verification, stakeholder alignment, and automated toolsets."
        },
        topics: [
          {
            id: "pm-u1-t1",
            title: "Conventional Waterfall vs Modern Iterative Management Principles",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in Dec 2024 & May 2024 (10 Marks)",
            depthLevel: "Comparison Table & Top 5 Modern Principles",
            relatedTopics: ["Late Risk Resolution in Waterfall", "Architecture-First Baseline"],
            summary: "Conventional waterfall deferred integration and testing to the very end of the project, meaning major architectural risks or misunderstood requirements were discovered only months later when rework costs exploded. Modern software management resolves high risks right in early iterations.",
            keyFormulasOrPoints: [
              "Top 5 Modern Principles: 1) Architecture-first process, 2) Iterative lifecycle with continuous verification, 3) Component-based reuse, 4) Visual modeling (UML), 5) Objective metric instrumentation.",
              "Cost of Defect Correction: Fixing a requirements bug in deployment costs 100x to 200x more than catching it during architecture phase!"
            ]
          },
          {
            id: "pm-u1-t2",
            title: "The 4 Levers of Software Economics (Size, Process, Team, Automation)",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked across 2024 & 2025 papers",
            depthLevel: "COCOMO Cost Model Analysis & Lever Breakdown",
            relatedTopics: ["Function Points vs LOC", "Component-Based Reuse", "Automated CI/CD Pipelines"],
            summary: "Software cost is driven by COCOMO model: Effort = A * (Size)^B * (Complexity Multipliers). To drastically improve software economics, organizations pull 4 high-leverage levers.",
            keyFormulasOrPoints: [
              "1. Reducing Size: High-level languages, Object-Oriented frameworks, and commercial off-the-shelf (COTS) reuse cut lines of code.",
              "2. Improving Process: Moving from waterfall to iterative lifecycles cuts waste and scrap rate.",
              "3. Improving Team Dynamics: Top 10% software architects and cohesive teams outperform average teams by 5x to 10x.",
              "4. Improving Automation: Round-trip engineering environments, automated test suites, and continuous integration eliminate manual friction."
            ]
          }
        ],
        graphData: {
          title: "Cost of Fixing Software Defects across Lifecycle Phases",
          type: "bar",
          labels: ["Requirements / Inception", "Design Phase", "Coding / Construction", "Testing Phase", "Production Deployment"],
          datasets: [
            {
              label: "Relative Cost Multiplier ($ to Fix)",
              data: [1, 5, 10, 50, 200],
              backgroundColor: ["#10b981", "#06b6d4", "#f59e0b", "#f43f5e", "#881337"]
            }
          ]
        }
      },
      {
        unitNumber: 2,
        title: "Software Management Process Framework & Artifacts",
        definition: "The modern management framework divides the software lifecycle into 4 sequential macro-phases, producing distinct management and engineering artifacts.",
        coreExplanation: "The 4 Life Cycle phases of Unified Process: 1) Inception (scope, business case, feasibility), 2) Elaboration (architecture baseline, resolving high-risk elements), 3) Construction (iterative coding of operational capability), and 4) Transition (beta deployment, user training, bug fixing). Artifacts are organized into Management sets, Engineering sets (Requirements, Design, Implementation, Deployment), and Pragmatic artifacts.",
        realWorldUses: "The exact framework used by enterprise Agile sprints, Jira project tracking, and Rational Unified Process (RUP).",
        pyqPattern: {
          weightage: "22 Marks (Core Passing Unit!)",
          frequentQuestions: [
            "Explain the 4 lifecycle phases: Inception, Elaboration, Construction, and Transition with milestones (10 Marks, Jun 2025 & Dec 2024)",
            "Explain the artifact sets of modern software management (Management, Engineering, Pragmatic artifacts) (10 Marks)",
            "Explain model-based software architectures and workflows of the process (7 Marks)"
          ],
          studyPath: "Memorize the table linking the 4 phases with their major milestone checkpoints: Lifecycle Objectives (LCO), Lifecycle Architecture (LCA), Initial Operational Capability (IOC), and Product Release (PR)."
        },
        topics: [
          {
            id: "pm-u2-t1",
            title: "The 4 Lifecycle Phases & Their Major Checkpoint Milestones",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "4 times across recent papers (Guaranteed 10 Marks)",
            depthLevel: "Phase vs Milestone Table & Resource Effort Allocation Graph",
            relatedTopics: ["Inception, Elaboration, Construction, Transition", "LCO, LCA, IOC, PR Milestones"],
            summary: "Modern software management anchors progress on 4 major business/engineering milestones.",
            keyFormulasOrPoints: [
              "1. Inception Phase -> Milestone: Lifecycle Objectives (LCO). Establishes business vision, scope, and feasibility.",
              "2. Elaboration Phase -> Milestone: Lifecycle Architecture (LCA). Resolves top 80% of technical risk, locks executable architecture baseline.",
              "3. Construction Phase -> Milestone: Initial Operational Capability (IOC). Iterative coding, unit testing, and alpha release.",
              "4. Transition Phase -> Milestone: Product Release (PR). Beta testing, user training, deployment cutover, and bug stabilization."
            ]
          },
          {
            id: "pm-u2-t2",
            title: "Artifact Sets: Management, Engineering & Pragmatic Artifacts",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in Dec 2024 & Jun 2025",
            depthLevel: "Artifact Classification Tree & Document Roles",
            relatedTopics: ["Work Breakdown Structure (WBS)", "Software Development Plan (SDP)", "UML Models"],
            summary: "To avoid drowning in outdated paper specifications, modern artifacts are organized cleanly into dynamic, evolving sets.",
            keyFormulasOrPoints: [
              "Management Set: Business Case, Software Development Plan (SDP), Work Breakdown Structure (WBS), Status metrics.",
              "Engineering Set: 1) Requirements Set (vision, use cases), 2) Design Set (UML class/sequence diagrams), 3) Implementation Set (source code, build files), 4) Deployment Set (executable packages, user manuals).",
              "Pragmatic Artifacts: Executable prototypes and automated test harnesses that demonstrate objective reality over paper documentation."
            ]
          }
        ],
        graphData: {
          title: "Resource Allocation Effort across the 4 Phases",
          type: "bar",
          labels: ["Inception (Scope)", "Elaboration (Architecture)", "Construction (Coding)", "Transition (Release)"],
          datasets: [
            {
              label: "Total Effort Percentage (%) of Engineering Budget",
              data: [5, 20, 65, 10],
              backgroundColor: "#f43f5e"
            }
          ]
        }
      },
      {
        unitNumber: 3,
        title: "Software Management Disciplines & Instrumentation Metrics",
        definition: "Iterative planning and process instrumentation track real-time project progress using objective metrics and core management indicators.",
        coreExplanation: "Core metrics measure: Work and Progress (LOC, function points, milestones achieved), Budget and Cost (actual vs planned expenditure), Staffing and Team dynamics, and Quality indicators (defect arrival vs closure rates, mean time between failures). Process discriminants allow tailoring the rigor of management processes based on project scale, domain criticality, and team experience.",
        realWorldUses: "Burndown charts in Scrum/Agile dashboards and executive health monitoring of software deliverables.",
        pyqPattern: {
          weightage: "18 Marks",
          frequentQuestions: [
            "Explain Core Metrics and Management Indicators in project control (10 Marks, May 2024 & Jun 2025)",
            "Explain iterative process planning and project organizations/responsibilities (7 Marks)",
            "Explain process automation and process discriminants (7 Marks)"
          ],
          studyPath: "Be ready to list the 4 Core Metric categories clearly with 2 concrete examples under each category."
        },
        topics: [
          {
            id: "pm-u3-t1",
            title: "Core Metrics & Management Indicators (Work, Cost, Team, Quality)",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in May 2024 & Jun 2025",
            depthLevel: "4-Metric Category Breakdown & Defect Arrival/Closure Graph",
            relatedTopics: ["Earned Value Management (EVM)", "Defect Arrival Rate vs Closure Rate"],
            summary: "Objective instrumentation replaces subjective developer estimates (`I'm 90% done!`) with automated quantitative health metrics.",
            keyFormulasOrPoints: [
              "1. Work and Progress: Software size (LOC, function points, use cases completed), iteration milestone completion rate.",
              "2. Budget and Cost: Planned financial expenditure vs actual burn rate (Earned Value schedule cost variance).",
              "3. Staffing and Team: Turnover rates, domain experience balance, and productivity per engineering month.",
              "4. Quality Indicators: Defect arrival rate vs defect closure rate, Mean Time Between Failures (MTBF), test suite code coverage %."
            ]
          },
          {
            id: "pm-u3-t2",
            title: "Iterative Planning & Process Discriminants (Tailoring Rigor)",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Dec 2024",
            depthLevel: "Scale vs Criticality Matrix",
            relatedTopics: ["Work Breakdown Structure (WBS)", "Rolling Wave Planning"],
            summary: "Process discriminants dictate how heavily or lightly to formalize project controls. A 5-person mobile startup requires agile, lightweight ceremonies, while a 500-person avionics flight-control software project demands strict formal design verification and rigorous documentation.",
            keyFormulasOrPoints: [
              "Scale Discriminant: Small (<10 people) vs Medium (10-100) vs Large (>100 people) dictates management hierarchy depth.",
              "Criticality Discriminant: Low (internal utility) vs High (financial/safety-critical where failure costs human lives or millions of dollars)."
            ]
          }
        ],
        graphData: {
          title: "Defect Arrival Rate vs Defect Closure Rate over Sprints",
          type: "line",
          labels: ["Sprint 1", "Sprint 2", "Sprint 3", "Sprint 4", "Sprint 5 (Release Ready)"],
          datasets: [
            {
              label: "New Defects Discovered per Week",
              data: [45, 60, 35, 15, 3],
              borderColor: "#f43f5e",
              tension: 0.3
            },
            {
              label: "Defects Resolved & Closed per Week",
              data: [30, 55, 48, 28, 5],
              borderColor: "#10b981",
              tension: 0.3
            }
          ]
        }
      },
      {
        unitNumber: 4,
        title: "Agile Methodologies, Scrum Framework & Sprint Workflows",
        definition: "Agile project management prioritizes working software, rapid feedback loops, and self-organizing cross-functional teams over rigid long-term plans.",
        coreExplanation: "The Scrum framework operates via short iterations called Sprints (usually 2-4 weeks). Key roles include the Product Owner (maintains the prioritized Product Backlog), Scrum Master (removes impediments and facilitates ceremonies), and Development Team. Daily Standups keep alignment, while Sprint Planning, Sprint Review, and Retrospectives ensure continuous evaluation and process improvement.",
        realWorldUses: "Used by 85%+ of tech companies (Google, Microsoft, startups) to execute software roadmaps dynamically.",
        pyqPattern: {
          weightage: "16 Marks",
          frequentQuestions: [
            "Compare Agile vs Waterfall methodology across flexibility, cost of change, and customer involvement (10 Marks, Jun 2025)",
            "Explain the Scrum roles, ceremonies, and artifacts (Product backlog, Sprint backlog, Burndown chart) (10 Marks)"
          ],
          studyPath: "Draw the agile sprint loop showing Backlog -> Sprint Planning -> Daily Scrum -> Review -> Retrospective."
        },
        topics: [
          {
            id: "pm-u4-t1",
            title: "Scrum Framework: Roles, Ceremonies & Artifacts",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked across 2024 & 2025 papers",
            depthLevel: "Sprint Loop Diagram & 3 Roles / 4 Ceremonies Breakdown",
            relatedTopics: ["Product Owner vs Scrum Master", "Sprint Backlog vs Product Backlog", "Sprint Burndown Chart"],
            summary: "Scrum is an iterative framework organizing work into time-boxed 2-4 week Sprints with clear accountability.",
            keyFormulasOrPoints: [
              "3 Core Roles: Product Owner (VOICE OF CUSTOMER, prioritizes Product Backlog), Scrum Master (removes impediments, enforces agile rules), Development Team (self-organizing engineers).",
              "4 Ceremonies: Sprint Planning (picking items for sprint), Daily Standup (15-min sync on what I did/will do/blockers), Sprint Review (demo working software to stakeholders), Sprint Retrospective (continuous process improvement).",
              "3 Artifacts: Product Backlog (prioritized user stories), Sprint Backlog (selected sprint items), Burndown Chart (daily remaining story points)."
            ]
          },
          {
            id: "pm-u4-t2",
            title: "Agile Manifesto & Comparison: Agile vs Waterfall Mechanics",
            necessity: "High Priority ⭐⭐",
            pyqCount: "Asked in Jun 2025",
            depthLevel: "4 Core Values Table & Cost-of-Change Curve Comparison",
            relatedTopics: ["User Stories & Story Points", "Continuous Integration / Continuous Delivery (CI/CD)"],
            summary: "The Agile Manifesto values: 1) Individuals and interactions over processes and tools, 2) Working software over comprehensive documentation, 3) Customer collaboration over contract negotiation, 4) Responding to change over following a plan.",
            keyFormulasOrPoints: [
              "Agile vs Waterfall Table: Agile embraces late requirements change; Waterfall locks specifications early and penalizes changes.",
              "Velocity: Total story points successfully completed by the team inside a single sprint."
            ]
          }
        ],
        graphData: {
          title: "Sprint Burndown Chart (Remaining Story Points vs Days)",
          type: "line",
          labels: ["Day 1", "Day 3", "Day 5", "Day 7", "Day 9", "Day 10 (Sprint End)"],
          datasets: [
            {
              label: "Ideal Burndown Slope",
              data: [100, 80, 60, 40, 20, 0],
              borderColor: "#64748b",
              borderDash: [5, 5],
              tension: 0
            },
            {
              label: "Actual Team Progress",
              data: [100, 85, 55, 42, 12, 0],
              borderColor: "#f43f5e",
              tension: 0.2
            }
          ]
        }
      },
      {
        unitNumber: 5,
        title: "Software Risk Management & Quality Assurance",
        definition: "Risk management systematically identifies, analyzes, and mitigates potential project threats before they cause schedule or cost overruns.",
        coreExplanation: "Risk exposure is calculated as Risk Exposure (RE) = Probability of Occurrence * Impact Cost. Top software risks include personnel shortfalls, unrealistic schedules, requirements volatility, and technology failure. Mitigation strategies include prototyping, incremental builds, and automated testing. Software Quality Assurance (SQA) enforces verification (Are we building the product right?) and validation (Are we building the right product?).",
        realWorldUses: "Preventing mission-critical system failures and ensuring ISO/IEEE quality compliance.",
        pyqPattern: {
          weightage: "18 Marks",
          frequentQuestions: [
            "Explain Risk Management strategies and Boehm's Top 10 Software Risks (10 Marks, Dec 2024)",
            "Explain Software Quality Assurance (SQA), Verification vs Validation, and Capability Maturity Model (CMM levels) (10 Marks)"
          ],
          studyPath: "Memorize the 5 levels of the CMM (Capability Maturity Model): 1. Initial, 2. Repeatable, 3. Defined, 4. Managed, 5. Optimizing."
        },
        topics: [
          {
            id: "pm-u5-t1",
            title: "Boehm's Top 10 Software Risks & Risk Exposure (RE) Calculation",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked across 2024 & 2025 papers",
            depthLevel: "Risk Exposure Formula & Mitigation Strategy Table",
            relatedTopics: ["Risk Identification -> Analysis -> Prioritization -> Mitigation -> Monitoring", "Prototyping Mitigation"],
            summary: "Barry Boehm identified that 10 core risks cause over 90% of software project failures. Quantifying risks using Risk Exposure (`RE = Probability * Impact Cost`) allows managers to allocate engineering budget right where threats are highest.",
            keyFormulasOrPoints: [
              "Risk Exposure (RE) Formula: RE = P * C, where P is Probability of occurrence (0 to 1) and C is financial Impact Cost ($ or weeks delay).",
              "Top 4 Risks & Mitigation: 1) Personnel shortfalls -> Team building & cross-training; 2) Unrealistic schedule/budget -> Cost estimation models & incremental builds; 3) Requirements volatility -> Agile prototyping & user feedback; 4) Gold-plating (unnecessary features) -> Cost-benefit scrubbing."
            ]
          },
          {
            id: "pm-u5-t2",
            title: "Software Quality Assurance (SQA): Verification vs Validation & CMM Levels",
            necessity: "Must-Do Essential ⭐⭐⭐",
            pyqCount: "Asked in Dec 2024 & May 2024 (10 Marks)",
            depthLevel: "V vs V Comparison & 5 CMM Maturity Hierarchy Pyramid",
            relatedTopics: ["Capability Maturity Model Integration (CMMI)", "ISO 9001 Compliance", "Automated Regression Testing"],
            summary: "Software Quality Assurance guarantees defect-free deliverables through systematic process audits. Verification ensures the product adheres to engineering specifications during development (`Are we building the product right?`). Validation ensures the final product meets actual customer needs in real operations (`Are we building the right product?`). The Capability Maturity Model (CMM) grades organizational process maturity from Level 1 to Level 5.",
            keyFormulasOrPoints: [
              "Verification: Code reviews, syntax static analysis, unit testing (`Building the product right according to spec`).",
              "Validation: User acceptance testing (UAT), beta deployments (`Building the right product for user needs`).",
              "5 CMM Levels: Level 1 Initial (ad-hoc, heroic), Level 2 Repeatable (basic tracking), Level 3 Defined (standardized organization processes), Level 4 Managed (quantitative statistical metrics), Level 5 Optimizing (continuous process innovation)."
            ]
          }
        ],
        graphData: {
          title: "Risk Exposure Matrix & Mitigation Impact",
          type: "bar",
          labels: ["Unrealistic Schedule", "Requirements Volatility", "Personnel Turnover", "Architecture Bottlenecks"],
          datasets: [
            {
              label: "Initial Risk Exposure Severity ($ Cost Index)",
              data: [85, 75, 60, 70],
              backgroundColor: "#f43f5e"
            },
            {
              label: "Reduced Severity After Iterative Prototyping & CI/CD",
              data: [25, 20, 30, 15],
              backgroundColor: "#10b981"
            }
          ]
        }
      }
    ]
  }
];
