import { useState } from 'react';
import { MessageSquare } from "lucide-react";

const WaitingRoom = ({ joinChatRoom }) => {
  const [userName, setUserName] = useState('');
  const [chatRoom, setChatRoom] = useState('');

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <form
        className="w-full max-w-md bg-white dark:bg-gray-900 shadow-lg rounded-2xl p-8 space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          joinChatRoom(userName, chatRoom);
        }}
      >
        {/* Header */}
        <div className="flex flex-col items-center gap-2">
          <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
            <MessageSquare className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Join a Chat Room</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Enter your username and room name to start chatting</p>
        </div>

        {/* Username */}
        <div>
          <label htmlFor="userName" className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
            Username
          </label>
          <input
            type="text"
            id="userName"
            className="w-full rounded-lg border border-gray-300 dark:border-gray-700 text-white bg-gray-50 dark:bg-gray-800 p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Enter your name"
            required
          />
        </div>

        {/* Chat Room */}
        <div>
          <label htmlFor="chatRoom" className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
            Chat Room
          </label>
          <input
            type="text"
            id="chatRoom"
            className="w-full rounded-lg border text-white border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            onChange={(e) => setChatRoom(e.target.value)}
            placeholder="Room name"
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all shadow-md hover:shadow-lg"
        >
          Join Chat
        </button>
      </form>
    </div>
  );
};

export default WaitingRoom;
