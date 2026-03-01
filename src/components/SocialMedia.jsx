import { FaGithub, FaFacebook, FaLinkedin } from "react-icons/fa";
 {/* Social Media Icons */}
export default function SocialMedia({facebookLink, githubLink, linkedinLink}){
  const icon_size = 30;

   return(
 <div>
          <div className="mt-6 flex space-x-8 justify-center">
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white cursor-pointer"
              >
                <FaGithub size= {icon_size} />
              </a>
          
        
              <a
                href={linkedinLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white cursor-pointer"
              >
                <FaLinkedin size={icon_size} />
              </a>
            
              <a
                href={facebookLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white cursor-pointer"
              >
                <FaFacebook size={icon_size} />
              </a>
        
          </div>
 </div>);
 }

