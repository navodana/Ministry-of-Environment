import React, { useState, useEffect } from 'react';

const AdminContactMessagesPage = () => {
  const [messages, setMessages] = useState([]);
  const [stats, setStats] = useState({ total: 0, unread: 0, read: 0, replied: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [replyForm, setReplyForm] = useState({ subject: '', message: '' });
  const [replyStatus, setReplyStatus] = useState('');

  useEffect(() => {
    fetchMessages();
    fetchStats();
  }, [filter, currentPage]);

  const fetchMessages = () => {
    try {
      setLoading(true);
      setError(null);
      
      // Get messages from localStorage
      const storedMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      
      // Filter messages based on selected filter
      let filteredMessages = storedMessages;
      if (filter !== 'all') {
        filteredMessages = storedMessages.filter(msg => msg.status === filter);
      }
      
      // Calculate pagination
      const itemsPerPage = 10;
      const startIndex = (currentPage - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const paginatedMessages = filteredMessages.slice(startIndex, endIndex);
      
      setMessages(paginatedMessages);
      setTotalPages(Math.ceil(filteredMessages.length / itemsPerPage));
    } catch (err) {
      setError('Failed to load contact messages');
      console.error('Fetch messages error:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = () => {
    try {
      const storedMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      const total = storedMessages.length;
      const unread = storedMessages.filter(msg => msg.status === 'unread').length;
      const read = storedMessages.filter(msg => msg.status === 'read').length;
      const replied = storedMessages.filter(msg => msg.status === 'replied').length;
      
      setStats({ total, unread, read, replied });
    } catch (err) {
      console.error('Fetch stats error:', err);
    }
  };

  const handleMessageClick = (message) => {
    setSelectedMessage(message);
    
    // Mark as read if unread
    if (message.status === 'unread') {
      try {
        const storedMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        const updatedMessages = storedMessages.map(msg => 
          msg.id === message.id ? { ...msg, status: 'read' } : msg
        );
        localStorage.setItem('contactMessages', JSON.stringify(updatedMessages));
        
        fetchMessages();
        fetchStats();
      } catch (err) {
        console.error('Update message status error:', err);
      }
    }
  };

  const handleStatusUpdate = (messageId, newStatus) => {
    try {
      const storedMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      const updatedMessages = storedMessages.map(msg => 
        msg.id === messageId ? { ...msg, status: newStatus } : msg
      );
      localStorage.setItem('contactMessages', JSON.stringify(updatedMessages));
      
      fetchMessages();
      fetchStats();
      if (selectedMessage && selectedMessage.id === messageId) {
        setSelectedMessage({ ...selectedMessage, status: newStatus });
      }
    } catch (err) {
      setError('Failed to update message status');
      console.error('Update status error:', err);
    }
  };

  const handleDeleteMessage = (messageId) => {
    if (!window.confirm('Are you sure you want to delete this message?')) {
      return;
    }

    try {
      const storedMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      const updatedMessages = storedMessages.filter(msg => msg.id !== messageId);
      localStorage.setItem('contactMessages', JSON.stringify(updatedMessages));
      
      fetchMessages();
      fetchStats();
      if (selectedMessage && selectedMessage.id === messageId) {
        setSelectedMessage(null);
      }
    } catch (err) {
      setError('Failed to delete message');
      console.error('Delete message error:', err);
    }
  };

  const handleReplyChange = (e) => {
    setReplyForm({
      ...replyForm,
      [e.target.name]: e.target.value
    });
  };

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    
    if (!replyForm.subject || !replyForm.message) {
      setReplyStatus('error');
      setTimeout(() => setReplyStatus(''), 3000);
      return;
    }

    try {
      setReplyStatus('sending');
      
      // Simulate sending reply
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Store reply in localStorage
      const replies = JSON.parse(localStorage.getItem('messageReplies') || '[]');
      const newReply = {
        id: Date.now(),
        messageId: selectedMessage.id,
        subject: replyForm.subject,
        message: replyForm.message,
        timestamp: new Date().toISOString(),
        adminName: 'Admin'
      };
      replies.push(newReply);
      localStorage.setItem('messageReplies', JSON.stringify(replies));
      
      // Update message status to replied
      const storedMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      const updatedMessages = storedMessages.map(msg => 
        msg.id === selectedMessage.id ? { ...msg, status: 'replied' } : msg
      );
      localStorage.setItem('contactMessages', JSON.stringify(updatedMessages));
      
      setReplyForm({ subject: '', message: '' });
      setReplyStatus('success');
      setTimeout(() => setReplyStatus(''), 3000);
      
      // Refresh messages and stats
      fetchMessages();
      fetchStats();
      
      // Update selected message status
      setSelectedMessage({ ...selectedMessage, status: 'replied' });
    } catch (err) {
      setReplyStatus('error');
      setTimeout(() => setReplyStatus(''), 3000);
      console.error('Reply error:', err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'unread':
        return 'bg-red-100 text-red-800';
      case 'read':
        return 'bg-blue-100 text-blue-800';
      case 'replied':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading contact messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Contact Messages</h1>
              <p className="text-gray-600">Manage user inquiries and feedback</p>
            </div>
            <button
              onClick={() => window.history.back()}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            <div className="text-sm text-gray-600">Total Messages</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-2xl font-bold text-red-600">{stats.unread}</div>
            <div className="text-sm text-gray-600">Unread</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-2xl font-bold text-blue-600">{stats.read}</div>
            <div className="text-sm text-gray-600">Read</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-2xl font-bold text-green-600">{stats.replied}</div>
            <div className="text-sm text-gray-600">Replied</div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b">
            <div className="flex space-x-8 px-6">
              {['all', 'unread', 'read', 'replied'].map((status) => (
                <button
                  key={status}
                  onClick={() => {
                    setFilter(status);
                    setCurrentPage(1);
                  }}
                  className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                    filter === status
                      ? 'border-green-primary text-green-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {status} {status === 'all' ? '' : `(${stats[status]})`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Messages List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              <div className="divide-y">
                {messages.length === 0 ? (
                  <div className="p-6 text-center text-gray-500">
                    No messages found
                  </div>
                ) : (
                  messages.map((message) => (
                    <div
                      key={message.id}
                      onClick={() => handleMessageClick(message)}
                      className={`p-6 hover:bg-gray-50 cursor-pointer ${
                        selectedMessage?.id === message.id ? 'bg-green-50' : ''
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <div className="flex items-center mb-1">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full mr-2 ${getStatusColor(message.status)}`}>
                              {message.status}
                            </span>
                            <h3 className="font-medium text-gray-900">{message.name}</h3>
                          </div>
                          <p className="text-sm text-gray-600">{message.email}</p>
                          <p className="text-sm text-gray-500 mt-1">{formatDate(message.timestamp)}</p>
                        </div>
                      </div>
                      <h4 className="font-medium text-gray-900 mb-1">{message.subject}</h4>
                      <p className="text-sm text-gray-600 line-clamp-2">{message.message}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-6 py-4 border-t flex justify-between items-center">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <span className="text-sm text-gray-700">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Message Details */}
          <div className="lg:col-span-1">
            {selectedMessage ? (
              <div className="bg-white rounded-lg shadow">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Message Details</h3>
                    <button
                      onClick={() => setSelectedMessage(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Status</label>
                      <div className="mt-1">
                        <select
                          value={selectedMessage.status}
                          onChange={(e) => handleStatusUpdate(selectedMessage.id, e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-primary focus:border-green-primary"
                        >
                          <option value="unread">Unread</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Name</label>
                      <p className="mt-1 text-gray-900">{selectedMessage.name}</p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Email</label>
                      <p className="mt-1 text-gray-900">{selectedMessage.email}</p>
                    </div>

                    {selectedMessage.phone && (
                      <div>
                        <label className="text-sm font-medium text-gray-700">Phone</label>
                        <p className="mt-1 text-gray-900">{selectedMessage.phone}</p>
                      </div>
                    )}

                    <div>
                      <label className="text-sm font-medium text-gray-700">Subject</label>
                      <p className="mt-1 text-gray-900">{selectedMessage.subject}</p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Message</label>
                      <p className="mt-1 text-gray-900 whitespace-pre-wrap">{selectedMessage.message}</p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Received</label>
                      <p className="mt-1 text-gray-900">{formatDate(selectedMessage.timestamp)}</p>
                    </div>

                    <div className="pt-4 border-t">
                      <button
                        onClick={() => handleDeleteMessage(selectedMessage.id)}
                        className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 mb-4"
                      >
                        Delete Message
                      </button>
                    </div>

                    {/* Reply Section */}
                    <div className="pt-4 border-t">
                      <h4 className="text-lg font-medium text-gray-900 mb-4">Reply to Message</h4>
                      
                      {replyStatus === 'success' && (
                        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded">
                          <p className="text-green-700 text-sm">Reply sent successfully!</p>
                        </div>
                      )}
                      
                      {replyStatus === 'error' && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded">
                          <p className="text-red-700 text-sm">Failed to send reply. Please try again.</p>
                        </div>
                      )}

                      <form onSubmit={handleReplySubmit} className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Subject</label>
                          <input
                            type="text"
                            name="subject"
                            value={replyForm.subject}
                            onChange={handleReplyChange}
                            placeholder={`Re: ${selectedMessage.subject || ""}`}
                            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-primary focus:border-green-primary"
                          />
                        </div>
                        
                        <div>
                          <label className="text-sm font-medium text-gray-700">Reply Message</label>
                          <textarea
                            name="message"
                            value={replyForm.message}
                            onChange={handleReplyChange}
                            rows="4"
                            placeholder="Type your reply here..."
                            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-primary focus:border-green-primary resize-none"
                          />
                        </div>
                        
                        <button
                          type="submit"
                          disabled={replyStatus === 'sending'}
                          className="w-full px-4 py-2 bg-green-primary text-white rounded-md hover:bg-green-secondary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                        >
                          {replyStatus === 'sending' ? (
                            <>
                              <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Sending Reply...
                            </>
                          ) : (
                            'Send Reply'
                          )}
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-center text-gray-500">
                  Select a message to view details
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminContactMessagesPage;
