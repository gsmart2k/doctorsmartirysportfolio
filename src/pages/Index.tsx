import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Twitter, MessageCircle } from "lucide-react";

const Index = () => {
  const projects = [
    {
      title: "IRYS Cap Generator",
      description: "Upload your photo and add the perfect IRYS cap! A fun tool to wear your IRYS pride.",
      image: "https://assets-gen.codenut.dev/images/1762111536_f4ce3e09.png",
      link: "https://iryscapgenerator.netlify.app/"
    },
    {
      title: "IRYS Catcher",
      description: "An addictive arcade-style game where you catch falling IRYS items. Test your reflexes!",
      image: "https://assets-gen.codenut.dev/images/1762111548_6b0b524b.png",
      link: "https://iryscatcher.netlify.app/"
    },
    {
      title: "IRYS Sprite Race",
      description: "Add up to 50 racers and watch them compete to the finish line in this exciting race simulator.",
      image: "https://assets-gen.codenut.dev/images/1762111559_6253d2eb.png",
      link: "https://irysspriterace.netlify.app/"
    },
    {
      title: "SpriteTok",
      description: "A blockchain-powered social media platform. Share moments, connect wallets, and engage with the web3 community.",
      image: "https://assets-gen.codenut.dev/images/1762111573_b78dafa3.png",
      link: "https://spritetok.codenut.xyz/"
    },
    {
      title: "IRYS Halloween Card",
      description: "Haunt your IRYS PFP! Transform your profile picture into a spooky Halloween masterpiece.",
      image: "https://assets-gen.codenut.dev/images/1762111584_d8378a86.png",
      link: "https://iryshalloweencard.netlify.app/"
    }
  ];

  const tweets = [
    {
      author: "Doctor Smart",
      handle: "@doctorsmart",
      content: "Just shipped a new dApp on Irys! Permanent storage meets seamless UX. The future of web3 is here.",
      date: "2 days ago"
    },
    {
      author: "Doctor Smart",
      handle: "@doctorsmart",
      content: "Building on Irys has been incredible. Fast, reliable, and truly permanent. This is what decentralization should feel like.",
      date: "1 week ago"
    },
    {
      author: "Doctor Smart",
      handle: "@doctorsmart",
      content: "New meme drop incoming! Stay tuned for some blockchain-powered creativity.",
      date: "2 weeks ago"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
        <div className="container mx-auto px-4 py-32 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
              Hey, I'm Doctor Smart 👋
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed">
              I am interested in IRYS and its tech. I create apps and ideas powered by Irys and web3.
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <ExternalLink className="mr-2 h-5 w-5" />
                View Projects
              </Button>
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10" asChild>
                <a href="https://x.com/i_write_codes" target="_blank" rel="noopener noreferrer">
                  <Twitter className="mr-2 h-5 w-5" />
                  Follow on X
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10" asChild>
                <a href="https://discord.com/users/smart6609" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Discord: smart6609
                </a>
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Projects</h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Building the future of decentralized applications with permanent storage and seamless user experiences.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {projects.map((project, index) => (
                <Card 
                  key={index} 
                  className="bg-card/50 backdrop-blur border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="aspect-video overflow-hidden rounded-t-lg">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-foreground">{project.title}</CardTitle>
                    <CardDescription className="text-foreground/60">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      variant="outline" 
                      className="w-full border-accent text-accent hover:bg-accent/10"
                      onClick={() => window.open(project.link, '_blank')}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View on Irys
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Design Posters Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Design Posters</h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Creative visual designs and promotional posters for the IRYS community.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="group relative overflow-hidden rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4">
                <img 
                  src="https://assets-gen.codenut.dev/lib/b71fce25-176e-49bb-929b-c4db27767877/chess nig vs ind.png" 
                  alt="Cook Be Cooked - Nigeria vs India"
                  className="w-full h-full object-cover aspect-square"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Cook Be Cooked</h3>
                    <p className="text-sm text-foreground/70">Nigeria vs India - Community Event Poster</p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4 delay-100">
                <img 
                  src="https://assets-gen.codenut.dev/lib/b71fce25-176e-49bb-929b-c4db27767877/smash kart irys new.png" 
                  alt="IRYS Smash Karts"
                  className="w-full h-full object-cover aspect-square"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">IRYS Smash Karts</h3>
                    <p className="text-sm text-foreground/70">Nigerian Channel - 5pm W.A.T Wednesday</p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4 delay-200">
                <img 
                  src="https://assets-gen.codenut.dev/lib/b71fce25-176e-49bb-929b-c4db27767877/irys trivia.png" 
                  alt="IRYS Trivia"
                  className="w-full h-full object-cover aspect-square"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">IRYS Trivia</h3>
                    <p className="text-sm text-foreground/70">Sept. 3 | 02:30PM UTC - Discord Event</p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4 delay-300">
                <img 
                  src="https://assets-gen.codenut.dev/lib/b71fce25-176e-49bb-929b-c4db27767877/RUMBLE ROYALE.png" 
                  alt="IRYS Rumble Royale"
                  className="w-full h-full object-cover aspect-square"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">IRYS Rumble Royale</h3>
                    <p className="text-sm text-foreground/70">Nigerian Rumble Channel - 9pm Event</p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4 delay-400">
                <img 
                  src="https://assets-gen.codenut.dev/lib/b71fce25-176e-49bb-929b-c4db27767877/irys new month.png" 
                  alt="Happy New Month IRYS"
                  className="w-full h-full object-cover aspect-square"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Happy New Month</h3>
                    <p className="text-sm text-foreground/70">IRYS Community Celebration</p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4 delay-500">
                <img 
                  src="https://assets-gen.codenut.dev/lib/b71fce25-176e-49bb-929b-c4db27767877/irys chess poster.png" 
                  alt="IRYS Chess Clash"
                  className="w-full h-full object-cover aspect-square"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">IRYS Chess Clash</h3>
                    <p className="text-sm text-foreground/70">9PM - Chess.com Tournament</p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4 delay-600">
                <img 
                  src="https://assets-gen.codenut.dev/lib/b71fce25-176e-49bb-929b-c4db27767877/Screenshot 2025-11-02 at 20.40.26.png" 
                  alt="The Programmables"
                  className="w-full h-full object-cover aspect-square"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">The Programmables</h3>
                    <p className="text-sm text-foreground/70">Oct 31st - SpriteFlix Exclusive</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contributions / Tweets Section */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Contributions & Updates</h2>
              <p className="text-lg text-foreground/70">
                Sharing thoughts, builds, and ideas from the web3 frontier.
              </p>
            </div>
            
            {/* Lyrics Marketplace Project Showcase */}
            <Card className="bg-card/50 backdrop-blur border-primary/20 hover:border-primary/50 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">🎵 Lyrics Marketplace - In Development</CardTitle>
                <CardDescription className="text-foreground/70">
                  Building a decentralized platform for musicians to buy and sell lyrics using IRYS permanent storage
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg overflow-hidden border border-primary/20">
                  <img 
                    src="https://assets-gen.codenut.dev/lib/b71fce25-176e-49bb-929b-c4db27767877/Screenshot 2025-11-02 at 20.48.50.png" 
                    alt="Lyrics Marketplace Interface"
                    className="w-full h-auto"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-foreground/80">
                    <strong>Key Features:</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-foreground/70">
                    <li>Upload and sell original lyrics with permanent IRYS storage</li>
                    <li>Browse marketplace of lyrics from talented writers</li>
                    <li>Secure wallet integration for seamless transactions</li>
                    <li>Track purchases and manage your lyric portfolio</li>
                    <li>Connect musicians with lyricists in a decentralized ecosystem</li>
                  </ul>
                  <p className="text-foreground/70 pt-2">
                    This platform empowers songwriters to monetize their creativity while giving musicians access to quality lyrics, all stored permanently on the blockchain.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Discord Community Contributions */}
            <Card className="bg-card/50 backdrop-blur border-primary/20 hover:border-primary/50 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 delay-100">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">💬 Discord Community Leadership</CardTitle>
                <CardDescription className="text-foreground/70">
                  Active contributor and event organizer in the IRYS Nigeria Discord channel
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <p className="text-foreground/80">
                    <strong>Community Contributions:</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-foreground/70">
                    <li>Successfully organized and hosted multiple community events in the Nigeria channel</li>
                    <li>Mentored junior members by answering technical questions and helping them establish their presence in the server</li>
                    <li>Created the viral Halloween card that gained significant traction across the community</li>
                    <li>Designed the popular IRYS Sign card used by community members</li>
                  </ul>
                  <p className="text-foreground/70 pt-2">
                    Committed to fostering an inclusive and supportive environment where both newcomers and experienced members can thrive and contribute to the IRYS ecosystem.
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <div className="text-center pt-4">
              <Button 
                variant="outline" 
                size="lg"
                className="border-accent text-accent hover:bg-accent/10"
                asChild
              >
                <a href="https://x.com/i_write_codes" target="_blank" rel="noopener noreferrer">
                  <Twitter className="mr-2 h-5 w-5" />
                  View More on X
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-primary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <p className="text-foreground/60">
              © {new Date().getFullYear()} Doctor Smart. Building the decentralized future.
            </p>
            <div className="flex gap-6 justify-center">
              <a href="https://x.com/i_write_codes" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors">
                Twitter
              </a>
              <a href="https://github.com/gsmart2k" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors">
                GitHub
              </a>
              <a href="https://irys.xyz" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors">
                Irys
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
