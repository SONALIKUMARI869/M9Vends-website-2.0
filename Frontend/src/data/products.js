
import bookVendingImage from "../assets/images/Futuristic M9Vends Book Vending Machine.png";
import officeVendingImage from "../assets/images/Futuristic M9Vends Office Vending Machine.png";
import showroomVendingImage from "../assets/images/Futuristic M9Vends Showroom Vending Machine.png";

export const products = [
    {
        slug: "semi-automatic-vending-machine",
        number: "01",
        name: "Semi-Automatic Vending Machine",
        category: "Freshly Prepared Food",
        status: "Developed",
        statusColor: "bg-[#E5F0E3] text-[#245C35]",
        stageIndex: 2,
        summary:
            "A product-specific vending system built around the pani-puri serving process.",
        description:
            "Our early vending machine development began with a semi-automated pani-puri vending cart. It brings together product-specific mechanical construction, motors, sensors and electronic controls to support a more consistent dispensing process.",
        highlights: [
            "Designed around the pani-puri serving process",
            "Motor-assisted mechanical operation",
            "Sensor-based electronic controls",
            "A foundation for wider vending applications",
        ],
        designedFor: ["Pani-puri vending cart", "Freshly prepared food"],
        note:
            "Semi-automated operation involves human participation for activities such as refilling, cleaning and maintenance.",
    },
    {
        slug: "iot-connected-vending-machine",
        number: "02",
        name: "Fully Automated IoT-Connected Vending Machine",
        category: "Connected Vending",
        status: "In Development",
        statusColor: "bg-[#E1F1F2] text-[#075D69]",
        stageIndex: 1,
        image: showroomVendingImage,
        summary:
            "An evolving platform combining automated dispensing, embedded control and connectivity.",
        description:
            "The next direction in our vending development focuses on combining automated dispensing with embedded control and connected technology. The broader vision includes connectivity and software-based machine management.",
        highlights: [
            "Automated dispensing architecture",
            "Embedded electronics and control systems",
            "IoT connectivity as part of development",
            "Future direction towards multi-machine management",
        ],
        designedFor: ["Automated dispensing", "Connected machine management"],
        note:
            "Connectivity, cloud software and fleet-management capabilities are development directions, not claims of an already operational service.",
    },
    {
        slug: "hybrid-snacks-cold-drinks-vending-machine",
        number: "03",
        name: "Hybrid Snacks & Cold Drinks Vending Machine",
        category: "Food & Beverage",
        status: "Concept",
        statusColor: "bg-[#F3EBDD] text-[#805C25]",
        stageIndex: 0,
        image: officeVendingImage,
        summary:
            "A proposed two-zone machine for packaged snacks and cold beverages.",
        description:
            "A proposed hybrid vending concept designed to bring packaged snacks and cold beverages together in one machine. The design direction considers separate storage environments for different product requirements.",
        highlights: [
            "Two-zone vending concept",
            "Ambient storage for packaged snacks",
            "Separate refrigerated beverage compartment",
            "Product-specific storage and dispensing design",
        ],
        designedFor: ["Packaged snacks", "Cold beverages"],
        note: "This concept is subject to engineering development and technical validation.",
    },
    {
        slug: "book-vending-machine",
        number: "04",
        name: "Book Vending Machine",
        category: "Books & Educational Products",
        status: "Prototype / In Development",
        statusColor: "bg-[#E9EBDD] text-[#405C4D]",
        stageIndex: 1,
        image: bookVendingImage,
        summary:
            "A vending concept that makes books and educational products accessible through automated dispensing.",
        description:
            "A vending solution concept for books and educational products. Its development explores how product dimensions, storage arrangements and dispensing mechanisms can be adapted for non-food applications.",
        highlights: [
            "Designed around book dimensions and formats",
            "Product-specific storage arrangement",
            "Adaptable dispensing mechanism",
            "Potential applications in educational environments",
        ],
        designedFor: ["Books", "Educational products", "Educational environments"],
        note:
            "The final configuration and commercial specifications depend on the development stage and product requirements.",
    },
];

export const getProductBySlug = (slug) =>
    products.find((product) => product.slug === slug);