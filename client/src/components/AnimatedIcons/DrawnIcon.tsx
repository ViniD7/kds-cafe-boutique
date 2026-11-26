import { motion } from "framer-motion";

interface DrawnIconProps {
  name:
    | "altitude"
    | "botanica"
    | "thermostat"
    | "volcano"
    | "v60"
    | "prensa"
    | "drip"
    | "espresso"
    | "chat"
    | "bag"
    | "sparkles";
  className?: string;
  delay?: number;
  duration?: number;
}

export const DrawnIcon = ({
  name,
  className = "w-6 h-6 text-gold-bright",
  delay = 0.4,
  duration = 2.4,
}: DrawnIconProps) => {
  const pathVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0,
      transition: { duration: 0.15, ease: "easeOut" },
    },
    visible: (customDelay: number = delay) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: {
          delay: customDelay,
          duration,
          ease: [0.25, 0.1, 0.25, 1],
        },
        opacity: {
          delay: customDelay,
          duration: 0.8,
          ease: "easeOut",
        },
      },
    }),
  };

  const renderIconPaths = () => {
    switch (name) {
      case "altitude":
        return (
          <>
            {/* Front Mountain */}
            <motion.path
              d="M3 20L9.5 9L15 17"
              variants={pathVariants}
              custom={delay}
            />
            {/* Rear Higher Peak */}
            <motion.path
              d="M12 13L16 6.5L21.5 20H2.5"
              variants={pathVariants}
              custom={delay + 0.15}
            />
            {/* Elevation Arrow */}
            <motion.path
              d="M9.5 6V2M7.5 4L9.5 2L11.5 4"
              variants={pathVariants}
              custom={delay + 0.3}
            />
          </>
        );

      case "botanica":
        return (
          <>
            {/* Central Stem */}
            <motion.path
              d="M12 22C12 17 12 11 12 3"
              variants={pathVariants}
              custom={delay}
            />
            {/* Left Leaf */}
            <motion.path
              d="M12 14C7.5 14 5 10 6 7C9 6 12 10 12 14Z"
              variants={pathVariants}
              custom={delay + 0.15}
            />
            {/* Right Leaf */}
            <motion.path
              d="M12 9C16.5 9 19 5 18 2C15 1 12 5 12 9Z"
              variants={pathVariants}
              custom={delay + 0.25}
            />
            {/* Coffee cherries */}
            <motion.circle
              cx="10"
              cy="16"
              r="1.5"
              variants={pathVariants}
              custom={delay + 0.35}
            />
            <motion.circle
              cx="14"
              cy="11"
              r="1.5"
              variants={pathVariants}
              custom={delay + 0.4}
            />
          </>
        );

      case "thermostat":
        return (
          <>
            {/* Thermometer Stem and Bulb */}
            <motion.path
              d="M10 14.5V4A2 2 0 0 1 14 4V14.5A4 4 0 1 1 10 14.5Z"
              variants={pathVariants}
              custom={delay}
            />
            {/* Internal Mercury line */}
            <motion.path
              d="M12 8V15"
              variants={pathVariants}
              custom={delay + 0.2}
            />
            {/* Mercury Bulb Center */}
            <motion.circle
              cx="12"
              cy="16.5"
              r="1.75"
              variants={pathVariants}
              custom={delay + 0.25}
            />
            {/* Thermal measurement marks */}
            <motion.path
              d="M18 5H21M18 8H20M18 11H21"
              variants={pathVariants}
              custom={delay + 0.3}
            />
          </>
        );

      case "volcano":
        return (
          <>
            {/* Volcano body */}
            <motion.path
              d="M3 20L8.5 9.5M15.5 9.5L21 20H3Z"
              variants={pathVariants}
              custom={delay}
            />
            {/* Crater rim */}
            <motion.path
              d="M8.5 9.5C10.5 10.5 13.5 10.5 15.5 9.5"
              variants={pathVariants}
              custom={delay + 0.15}
            />
            {/* Mineral energy / smoke rays */}
            <motion.path
              d="M12 7V3M9 6L7.5 4M15 6L16.5 4"
              variants={pathVariants}
              custom={delay + 0.3}
            />
          </>
        );

      case "v60":
        return (
          <>
            {/* Top Rim */}
            <motion.path
              d="M4 6H20"
              variants={pathVariants}
              custom={delay}
            />
            {/* V60 Cone Filter */}
            <motion.path
              d="M5 6L10 16H14L19 6"
              variants={pathVariants}
              custom={delay + 0.1}
            />
            {/* Spiral ribbing inside */}
            <motion.path
              d="M8 8C9 10 11 11 12 13M16 8C15 10 13 11 12 13"
              variants={pathVariants}
              custom={delay + 0.2}
            />
            {/* Server base & handle */}
            <motion.path
              d="M7 16H17V20A2 2 0 0 1 15 22H9A2 2 0 0 1 7 20Z"
              variants={pathVariants}
              custom={delay + 0.3}
            />
            {/* Coffee drip into decanter */}
            <motion.path
              d="M12 17V19"
              variants={pathVariants}
              custom={delay + 0.4}
            />
          </>
        );

      case "prensa":
        return (
          <>
            {/* Top Plunger handle and knob */}
            <motion.path
              d="M9 2H15M12 2V12"
              variants={pathVariants}
              custom={delay}
            />
            {/* Beaker Glass Body */}
            <motion.path
              d="M6 6H18V19A2.5 2.5 0 0 1 15.5 21.5H8.5A2.5 2.5 0 0 1 6 19Z"
              variants={pathVariants}
              custom={delay + 0.15}
            />
            {/* Filter Mesh Plate */}
            <motion.path
              d="M6 12H18"
              variants={pathVariants}
              custom={delay + 0.25}
            />
            {/* French Press Beaker Handle */}
            <motion.path
              d="M18 9H21A1 1 0 0 1 22 10V16A1 1 0 0 1 21 17H18"
              variants={pathVariants}
              custom={delay + 0.35}
            />
          </>
        );

      case "drip":
        return (
          <>
            {/* Coffee Cup / Mug */}
            <motion.path
              d="M6 11V18A3 3 0 0 0 9 21H15A3 3 0 0 0 18 18V11H6Z"
              variants={pathVariants}
              custom={delay}
            />
            {/* Mug Handle */}
            <motion.path
              d="M18 13H20A2 2 0 0 1 22 15V16A2 2 0 0 1 20 18H18"
              variants={pathVariants}
              custom={delay + 0.15}
            />
            {/* Drip Coffee Bag Hanging Filter */}
            <motion.path
              d="M8.5 11V5.5H15.5V11"
              variants={pathVariants}
              custom={delay + 0.25}
            />
            {/* Drip Paper Wings */}
            <motion.path
              d="M5 11H8.5M15.5 11H19"
              variants={pathVariants}
              custom={delay + 0.35}
            />
          </>
        );

      case "espresso":
        return (
          <>
            {/* Main Coffee Droplet */}
            <motion.path
              d="M12 2.5C12 2.5 4.5 12 4.5 16.5A7.5 7.5 0 0 0 19.5 16.5C19.5 12 12 2.5 12 2.5Z"
              variants={pathVariants}
              custom={delay}
            />
            {/* Inner Crema Ribbon */}
            <motion.path
              d="M8.5 16.5A3.5 3.5 0 0 0 15.5 16.5"
              variants={pathVariants}
              custom={delay + 0.2}
            />
            {/* Small Drop highlight */}
            <motion.path
              d="M10 11C9.5 12 9 13.5 9 15"
              variants={pathVariants}
              custom={delay + 0.3}
            />
          </>
        );

      case "chat":
        return (
          <motion.path
            d="M21 11.5A8.38 8.38 0 0 1 19.5 16C18.1 18.5 15.2 20 12 20C10.5 20 9 19.5 7.7 18.7L3 20L4.3 15.3C3.5 14 3 12.5 3 11C3 6.6 7 3 12 3C17 3 21 6.8 21 11.5Z"
            variants={pathVariants}
            custom={delay}
          />
        );

      case "bag":
        return (
          <>
            <motion.path
              d="M6 8H18L19 21H5L6 8Z"
              variants={pathVariants}
              custom={delay}
            />
            <motion.path
              d="M9 8V6A3 3 0 0 1 15 6V8"
              variants={pathVariants}
              custom={delay + 0.15}
            />
          </>
        );

      case "sparkles":
      default:
        return (
          <>
            <motion.path
              d="M12 3V21M3 12H21"
              variants={pathVariants}
              custom={delay}
            />
            <motion.path
              d="M5.5 5.5L18.5 18.5M18.5 5.5L5.5 18.5"
              variants={pathVariants}
              custom={delay + 0.15}
            />
          </>
        );
    }
  };

  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
    >
      {renderIconPaths()}
    </motion.svg>
  );
};

export default DrawnIcon;
