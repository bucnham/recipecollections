import { storage } from "./storage";
import type { InsertVideo } from "@shared/schema";

const videosData: InsertVideo[] = [
  {
    title: "How to Chop an Onion",
    description: "Learn the proper technique for chopping an onion quickly and safely. Master the foundational knife skill that every home cook needs.",
    youtubeId: "dCGS067s0zo",
    category: "knife_skills",
    duration: "4:12",
    difficulty: "Beginner",
  },
  {
    title: "Basic Knife Skills",
    description: "Essential knife techniques including the proper grip, slicing, dicing, and mincing. Perfect for beginners learning their way around the kitchen.",
    youtubeId: "G-Fg7l7G1zw",
    category: "knife_skills",
    duration: "8:45",
    difficulty: "Beginner",
  },
  {
    title: "How to Dice Vegetables",
    description: "Step-by-step guide to dicing vegetables uniformly for even cooking. Learn the techniques that professional chefs use.",
    youtubeId: "20gwf7YttQM",
    category: "knife_skills",
    duration: "5:30",
    difficulty: "Beginner",
  },
  {
    title: "How to Boil Pasta Perfectly",
    description: "The complete guide to cooking pasta al dente. Learn the right water-to-pasta ratio, salting techniques, and when to add your pasta to the pot.",
    youtubeId: "EcZSwcvbWKI",
    category: "cooking_basics",
    duration: "6:15",
    difficulty: "Beginner",
  },
  {
    title: "How to Boil an Egg",
    description: "Master the art of boiling eggs to your preferred doneness - from soft-boiled to hard-boiled. Includes tips for easy peeling.",
    youtubeId: "hb0p2eCwsT8",
    category: "cooking_basics",
    duration: "3:45",
    difficulty: "Beginner",
  },
  {
    title: "How to Cook Rice",
    description: "Learn the foolproof method for cooking perfect fluffy rice every time. Covers stovetop and rice cooker methods.",
    youtubeId: "JOOSikanIlI",
    category: "cooking_basics",
    duration: "7:20",
    difficulty: "Beginner",
  },
  {
    title: "How to Season Food Properly",
    description: "Understanding salt, pepper, and when to season your food. Learn how to taste and adjust seasoning like a professional chef.",
    youtubeId: "yYqJH90tFCw",
    category: "cooking_basics",
    duration: "10:05",
    difficulty: "Intermediate",
  },
  {
    title: "How to Sauté Vegetables",
    description: "The technique for perfectly sautéed vegetables with great color and texture. Learn temperature control and timing.",
    youtubeId: "BI6jwPa81uc",
    category: "cooking_basics",
    duration: "5:50",
    difficulty: "Beginner",
  },
  {
    title: "How to Mince Garlic",
    description: "Two methods for mincing garlic - with a knife and with a press. Learn how to avoid common mistakes and get the best flavor.",
    youtubeId: "1y5h1pDHhzs",
    category: "prep_techniques",
    duration: "3:20",
    difficulty: "Beginner",
  },
  {
    title: "How to Peel and Devein Shrimp",
    description: "Step-by-step guide to cleaning shrimp quickly and efficiently. Includes tips for buying the best quality shrimp.",
    youtubeId: "Ug_VhHVGJSw",
    category: "prep_techniques",
    duration: "4:35",
    difficulty: "Beginner",
  },
  {
    title: "How to Zest Citrus",
    description: "Learn how to zest lemons, limes, and oranges without the bitter pith. Essential for adding bright flavor to dishes.",
    youtubeId: "JKsVqYmJjOc",
    category: "prep_techniques",
    duration: "2:50",
    difficulty: "Beginner",
  },
  {
    title: "How to Segment Citrus",
    description: "The technique for cutting perfect citrus segments (supremes) without membranes. Elevate your salads and desserts.",
    youtubeId: "s0kRYAHwYrI",
    category: "prep_techniques",
    duration: "4:10",
    difficulty: "Intermediate",
  },
  {
    title: "How to Blanch Vegetables",
    description: "Master the blanching technique for vibrant, perfectly cooked vegetables. Learn the ice bath method to stop cooking.",
    youtubeId: "RMRnZL9W-hs",
    category: "prep_techniques",
    duration: "5:25",
    difficulty: "Beginner",
  },
  {
    title: "How to Make a Roux",
    description: "Learn to make the foundation of many classic sauces. Understand the different stages of roux and their uses.",
    youtubeId: "SDYeCCJg9Hc",
    category: "sauce_making",
    duration: "6:40",
    difficulty: "Intermediate",
  },
  {
    title: "How to Make Basic Tomato Sauce",
    description: "A simple, delicious tomato sauce from scratch. Learn how to build flavor and achieve the perfect consistency.",
    youtubeId: "Upqp21Dm5vg",
    category: "sauce_making",
    duration: "8:15",
    difficulty: "Beginner",
  },
  {
    title: "How to Make Pan Sauce",
    description: "Turn pan drippings into a restaurant-quality sauce. Learn deglazing, reduction, and mounting with butter.",
    youtubeId: "yBPGGQbGKJI",
    category: "sauce_making",
    duration: "7:30",
    difficulty: "Intermediate",
  },
  {
    title: "How to Make Béchamel Sauce",
    description: "One of the five French mother sauces. Learn the classic technique for a smooth, creamy white sauce.",
    youtubeId: "P2LJIkuoRnU",
    category: "sauce_making",
    duration: "5:55",
    difficulty: "Intermediate",
  },
  {
    title: "How to Measure Flour Correctly",
    description: "The spoon and level method for accurate flour measurement. Avoid dense, dry baked goods with this essential technique.",
    youtubeId: "jfzkUbp3Quw",
    category: "baking_basics",
    duration: "2:30",
    difficulty: "Beginner",
  },
  {
    title: "How to Cream Butter and Sugar",
    description: "The foundation of many baked goods. Learn the proper technique for light, fluffy cookies and cakes.",
    youtubeId: "K8csuRYxfF8",
    category: "baking_basics",
    duration: "4:45",
    difficulty: "Beginner",
  },
  {
    title: "How to Fold Ingredients",
    description: "The gentle technique for incorporating delicate ingredients without deflating. Essential for soufflés, mousses, and light cakes.",
    youtubeId: "w75fSqPLkNY",
    category: "baking_basics",
    duration: "3:40",
    difficulty: "Intermediate",
  },
  {
    title: "How to Knead Dough",
    description: "Master the push, fold, and turn technique for developing gluten in bread dough. Learn to recognize when dough is properly kneaded.",
    youtubeId: "CZnoJ-AawqA",
    category: "baking_basics",
    duration: "6:20",
    difficulty: "Intermediate",
  },
  {
    title: "How to Make Whipped Cream",
    description: "From liquid cream to perfect peaks. Learn to avoid over-whipping and add flavor variations.",
    youtubeId: "qNFJwiFyTgk",
    category: "baking_basics",
    duration: "3:15",
    difficulty: "Beginner",
  },
];

async function seedVideos() {
  console.log("Starting video seeding...");
  
  try {
    const existingVideos = await storage.getAllVideos();
    
    if (existingVideos.length > 0) {
      console.log(`Database already contains ${existingVideos.length} videos. Skipping seed.`);
      return;
    }

    console.log(`Creating ${videosData.length} tutorial videos...`);
    await storage.createVideos(videosData);
    
    console.log("✓ Video seeding completed successfully!");
    console.log(`  - ${videosData.length} tutorial videos created`);
    
    const categoryCount = videosData.reduce((acc, video) => {
      acc[video.category] = (acc[video.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    console.log("\nVideos by category:");
    Object.entries(categoryCount).forEach(([category, count]) => {
      console.log(`  - ${category}: ${count} videos`);
    });
    
  } catch (error) {
    console.error("Error seeding videos:", error);
    throw error;
  }
}

seedVideos()
  .then(() => {
    console.log("Video seed script finished");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Video seed script failed:", error);
    process.exit(1);
  });
