using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.SignalR;
using Server.Models;

namespace Server.Hubs
{
    public class ChatHub : Hub
    {
        public async Task JoinToGroup(User conn)
        {
            await Clients.All.SendAsync("receivedMessage", "admin", $"{conn.Username} has Joined.");
        }
        public async Task JoinToChat(User conn)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, conn.ChatGroup);
            await Clients.Group(conn.ChatGroup).SendAsync("receivedMessage", "admin",$"{conn.Username} has join to {conn.ChatGroup}.");
        }
    }
}