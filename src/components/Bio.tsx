import React, { FC } from 'react';
import { motion, Variants } from 'framer-motion';

const ProfileBioCard: FC = () => {
    const userBio = `
        Hi, I'm Charles Deo! I'm passionate about sharing and connecting with people 
        through the items I own. I believe that the best way to make life easier and more 
        sustainable is by lending what we have to others who need it, instead of letting 
        things sit unused. Every item I share is cared for carefully, and I make sure each 
        rental experience is safe, smooth, and enjoyable for everyone involved.
        
        I enjoy seeing how my belongings can help others—whether it's for a project, an 
        event, or just trying something new without committing to buying it. For me, renting 
        isn't just about items; it's about building trust, fostering a sense of community, 
        and creating opportunities for people to make the most of what they need. I'm always 
        happy to answer questions, give tips, and make sure each transaction feels personal 
        and hassle-free.
        
        Let's make borrowing and lending simple, responsible, and fun. I'm excited to share 
        my things with you and help you get exactly what you need when you need it!
    `;

    const cardVariants: Variants = {
        hidden: { opacity: 0, x: 50 },
        visible: { 
            opacity: 1, 
            x: 0, 
            transition: { type: "spring", stiffness: 100, duration: 0.5, delay: 0.2 } 
        }
    };

    return (
        <motion.div 
            className="bg-white p-6 md:p-8 rounded-[50px] rounded-tl-none shadow-2xl overflow-hidden w-full max-w-4xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={cardVariants}
        >
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-3xl font-extrabold text-purple-700">Bio</h3>
                
                <motion.button
                    className="border-2 border-purple-400 text-purple-700 font-medium py-2 px-6 rounded-full text-base transition-all hover:bg-purple-50"
                    whileHover={{ scale: 1.05, boxShadow: "0 4px 8px rgba(126, 34, 206, 0.2)" }} 
                    whileTap={{ scale: 0.95 }}
                >
                    Edit
                </motion.button>
            </div>

            <p className="text-gray-700 leading-relaxed text-base whitespace-pre-line">
                {userBio}
            </p>
        </motion.div>
    );
};

export default ProfileBioCard;
