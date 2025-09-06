// app/home/page.tsx export default function Dashboard() { return ( <div className="min-h-screen flex flex-col bg-[#0f2027] text-[#cde9e9]"> {/* Header */} <header className="p-5 border-b-2 border-[#00ffd5] text-center bg-black/15"> <h1 className="text-[#00ffd5] text-2xl font-bold">DSRT Dashboard</h1> </header>

{/* Layout */}
  <div className="flex flex-1">
      {/* Sidebar */}
          <aside className="w-64 bg-[#0d2a30] border-r-2 border-[#00ffd5] p-4 space-y-4 hidden md:block">
                <nav className="space-y-2">
                        <a href="#" className="block p-2 rounded bg-[#001f27] hover:bg-[#00ffd5] hover:text-[#001f27]">🏠 Beranda</a>
                                <a href="#" className="block p-2 rounded bg-[#001f27] hover:bg-[#00ffd5] hover:text-[#001f27]">🖼️ Foto</a>
                                        <a href="#" className="block p-2 rounded bg-[#001f27] hover:bg-[#00ffd5] hover:text-[#001f27]">🎬 Video</a>
                                                <a href="#" className="block p-2 rounded bg-[#001f27] hover:bg-[#00ffd5] hover:text-[#001f27]">🎨 Logo</a>
                                                        <a href="#" className="block p-2 rounded bg-[#001f27] hover:bg-[#00ffd5] hover:text-[#001f27]">✂️ Remove BG</a>
                                                              </nav>
                                                                  </aside>
                                                                  
                                                                      {/* Workspace */}
                                                                          <main className="flex-1 flex flex-col">
                                                                                {/* Editor Area */}
                                                                                      <div className="flex-1 p-6 flex flex-col items-center justify-center">
                                                                                              <h2 className="text-xl mb-4">Workspace Editing</h2>
                                                                                                      <div className="w-full max-w-4xl h-[400px] bg-[#001f27] border-2 border-[#00ffd5] rounded-lg flex items-center justify-center">
                                                                                                                <p className="text-[#00ffd5] opacity-70">Canvas kosong — tempat editor (foto, video, logo)</p>
                                                                                                                        </div>
                                                                                                                              </div>
                                                                                                                              
                                                                                                                                    {/* Timeline */}
                                                                                                                                          <div className="w-full bg-[#0d2a30] border-t-2 border-[#00ffd5] p-4">
                                                                                                                                                  <h3 className="text-[#00ffd5] text-sm font-semibold mb-2">Timeline</h3>
                                                                                                                                                          <div className="h-24 bg-[#001f27] border border-[#00ffd5] rounded-lg flex items-center justify-center">
                                                                                                                                                                    <p className="text-[#00ffd5] opacity-70">Track kosong — drop video, audio, gambar di sini</p>
                                                                                                                                                                            </div>
                                                                                                                                                                                  </div>
                                                                                                                                                                                      </main>
                                                                                                                                                                                        </div>

                                                                                                                                                                                          {/* Footer */}
                                                                                                                                                                                            <footer className="bg-[#001f27] p-4 text-center text-[#00ffd5] border-t-2 border-[#00ffd5]">
                                                                                                                                                                                                © 2025 DSRT — Dashboard
                                                                                                                                                                                                  </footer>
                                                                                                                                                                                                  </div>

                                                                                                                                                                                                  ); }

                                                                                                                                                                                                  