import React from 'react'

const VoiceUseCase = () => {
  // Voice command categories data
  const commandCategories = [
    {
      title: "Getting Started",
      commands: [
        "MindWave", 
        "Who are you", 
        "Who created you", 
        "Go to sleep , Exit or Quit (stop assistant)", 
         
      ]
    },
    {
      title: "Mouse and Browser Actions",
      commands: [
        "Click , Right click , Double click", 
        "Scroll down", 
        "Scroll up", 
        "Refresh page", 
        "Full screen", 
        "Exit full screen"
      ]
    },

    {
      title: "Opening Applications",
      commands: [
        "Open Notepad", 
        "Close Notepad", 
        "Open Paint", 
        "Close Paint", 
        "VS Code", 
        "Close VS Code", 
        "Open calculator"
      ]
    },
    {
      title: "System Controls",
      commands: [
        "Open Start Menu", 
        "Open search", 
        "Open settings", 
        "Open This PC", 
        "Open recycle bin", 
        "Open control panel", 
        "Open drive C", 
        "Open drive D", 
        "Open drive E", 
        "Open downloads", 
        "Switch app", 
        "Shutdown computer", 
        "Restart computer", 
        "Check disk space", 
        "Maximize window"
      ]
    },

    {
      title: "Browsing the Internet",
      commands: [
        "Just open Google(only opens)", 
        "Open Google (opens and ask for what to search)", 
        "Just open YouTube", 
        "Open YouTube", 
        "Search on YouTube [something]", 
        "Open Chrome", 
        "Close browser", 
        "Open new tab", 
        "Next tab", 
        "Previous tab", 
        "Close tab", 
        "Close window", 
        "Open history", 
        "Open downloads", 
        "Clear browsing history"
      ]
    },

 
    {
      title: "Text and Editing",
      commands: [
        "Copy text", 
        "Cut text", 
        "Paste text", 
        "Write [text]", 
        "Undo", 
        "Redo", 
        "Press enter", 
        "Press escape", 
        "Press tab", 
        "Press space", 
        "Press backspace", 
        "Press delete"
      ]
    },

   {
      title: "Volume and Brightness",
      commands: [
        "Volume up , Volume down", 
        "Mute , Unmute", 
        "Increase video volume", 
        "Decrease video volume", 
        "Increase brightness", 
        "Decrease brightness"
      ]
    },

    {
      title: "Media and Camera",
      commands: [
        "Play media", 
        "Pause media", 
        "Open camera", 
        "Close camera"
      ]
    },
    {
      title: "File and Folder Management",
      commands: [
        "Take screenshot", 
        "Create new folder"
      ]
    },
    {
      title: "Calculations and Time",
      commands: [
        "Calculate [expression]", 
        "Current time"
      ]
    }
  ];

  return (
    <div className="flex items-center justify-center mt-20 p-4">
      <div className="w-full border-[1px] border-white border-opacity-30 backdrop-blur-sm bg-white/10 rounded-lg shadow-xl p-8">
        <h1 className="text-3xl font-bold text-white mb-8 text-center">Voice Assistant Command List</h1>
<p className='text-center px-40 pb-10 tracking-wide'> Learn how to control your computer using voice commands. This comprehensive guide shows all the gestures supported by our Voice assistant.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
          {commandCategories.map((category, index) => (
            <div key={index} className="relative h-fit">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-200"></div>
              <div className="pl-4 tracking-wide">
                <h2 className="text-xl font-semibold text-white mb-4">
                  {category.title}
                </h2>
                <ul className="space-y-2">
                  {category.commands.map((command, cmdIndex) => (
                    <li key={cmdIndex} className="text-slate-200">
                      {command}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default VoiceUseCase