
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Table, 
  TableHeader, 
  TableRow, 
  TableHead, 
  TableBody, 
  TableCell 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import AdminNavbar from '@/components/admin/AdminNavbar';

type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  selected_package: string;
  message: string | null;
  created_at: string;
  status?: string;
};

const AdminDashboard = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const navigate = useNavigate();
  
  // Check if user is logged in
  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        navigate('/admin/login');
        return;
      }
      
      fetchInquiries();
    };
    
    checkAuth();
  }, [navigate]);
  
  const fetchInquiries = async () => {
    setIsLoading(true);
    try {
      // Create a view to get inquiries table with status column
      const { data, error } = await supabase
        .from('inquiries')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      // Only show active inquiries
      const activeInquiries = data.filter(
        (inq: any) => !inq.status || inq.status !== 'closed'
      );
      
      setInquiries(activeInquiries);
    } catch (error) {
      console.error('Error fetching inquiries:', error);
      toast.error('Failed to load inquiries');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleViewDetails = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
  };
  
  const handleCloseInquiry = async (id: string) => {
    try {
      const { error } = await supabase
        .from('inquiries')
        .update({ status: 'closed' })
        .eq('id', id);
      
      if (error) throw error;
      
      // Update local state to reflect the change
      setInquiries(inquiries.filter((inq) => inq.id !== id));
      
      if (selectedInquiry?.id === id) {
        setSelectedInquiry(null);
      }
      
      toast.success('Inquiry marked as closed');
    } catch (error) {
      console.error('Error closing inquiry:', error);
      toast.error('Failed to update inquiry status');
    }
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AdminNavbar />
      
      <div className="flex flex-col md:flex-row p-4 gap-4 flex-grow">
        {/* Inquiries List */}
        <div className="w-full md:w-2/3 lg:w-3/4">
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl font-heading text-zonekart-dark-blue">
                Customer Inquiries
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-6">Loading inquiries...</div>
              ) : inquiries.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead className="hidden md:table-cell">Contact</TableHead>
                        <TableHead>Destination</TableHead>
                        <TableHead className="hidden sm:table-cell">Date</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {inquiries.map((inquiry) => (
                        <TableRow key={inquiry.id}>
                          <TableCell className="font-medium">{inquiry.name}</TableCell>
                          <TableCell className="hidden md:table-cell">
                            <div>{inquiry.email}</div>
                            <div className="text-sm text-gray-500">{inquiry.phone}</div>
                          </TableCell>
                          <TableCell>{inquiry.selected_package}</TableCell>
                          <TableCell className="hidden sm:table-cell">
                            {formatDate(inquiry.created_at)}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                variant="ghost"
                                onClick={() => handleViewDetails(inquiry)}
                                className="text-zonekart-blue hover:text-zonekart-blue hover:bg-zonekart-blue/10"
                              >
                                View
                              </Button>
                              <Button 
                                size="sm" 
                                variant="ghost"
                                onClick={() => handleCloseInquiry(inquiry.id)}
                                className="text-zonekart-orange hover:text-zonekart-orange hover:bg-zonekart-orange/10"
                              >
                                Close
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-6 text-gray-500">
                  No active inquiries at the moment.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        
        {/* Inquiry Details */}
        <div className="w-full md:w-1/3 lg:w-1/4">
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl font-heading text-zonekart-dark-blue">
                Inquiry Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedInquiry ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-sm text-gray-500">Client Name</h3>
                    <p>{selectedInquiry.name}</p>
                  </div>
                  <div>
                    <h3 className="font-medium text-sm text-gray-500">Email</h3>
                    <p>{selectedInquiry.email}</p>
                  </div>
                  <div>
                    <h3 className="font-medium text-sm text-gray-500">Phone</h3>
                    <p>{selectedInquiry.phone}</p>
                  </div>
                  <div>
                    <h3 className="font-medium text-sm text-gray-500">Package</h3>
                    <p>{selectedInquiry.selected_package}</p>
                  </div>
                  <div>
                    <h3 className="font-medium text-sm text-gray-500">Date</h3>
                    <p>{formatDate(selectedInquiry.created_at)}</p>
                  </div>
                  <div>
                    <h3 className="font-medium text-sm text-gray-500">Message</h3>
                    <p className="whitespace-pre-wrap">{selectedInquiry.message || 'No message provided'}</p>
                  </div>
                  <div className="pt-2">
                    <Button 
                      onClick={() => handleCloseInquiry(selectedInquiry.id)}
                      className="w-full bg-zonekart-orange hover:bg-zonekart-orange/90"
                    >
                      Mark as Closed
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-10 text-gray-500">
                  Select an inquiry to view details
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
