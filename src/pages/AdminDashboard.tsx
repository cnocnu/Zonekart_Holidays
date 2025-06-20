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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ChevronDown } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import AdminNavbar from '@/components/admin/AdminNavbar';
import AdminComments from '@/components/admin/AdminComments';
import { getActiveInquiries, deleteInquiry, closeInquiry } from '@/services/adminService';
import { groupBookingService } from '@/services/groupBookingService';

type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone_number: string;
  interested_package: string;
  message: string | null;
  created_at: string;
  status?: string | null;
};

type GroupBooking = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  destination: string;
  preferred_month: string | null;
  travel_date: string | null;
  num_people: number | null;
  num_rooms: number | null;
  num_adults: number | null;
  num_children: number | null;
  city_of_origin: string | null;
  travel_duration: string | null;
  group_type: string | null;
  created_at: string;
};

const AdminDashboard = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [groupBookings, setGroupBookings] = useState<GroupBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<GroupBooking | null>(null);
  const [dashboardView, setDashboardView] = useState<'inquiries' | 'bookings'>('inquiries');
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<{id: string, type: 'inquiry' | 'booking'} | null>(null);
  const navigate = useNavigate();
  
  // Check if user is logged in
  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        navigate('/admin/login');
        return;
      }
      
      if (dashboardView === 'inquiries') {
        fetchInquiries();
      } else {
        fetchGroupBookings();
      }
    };
    
    checkAuth();
  }, [navigate, dashboardView]);
  
  const handleStatusChange = async (id: string, newStatus: string, type: 'inquiry' | 'booking') => {
    console.log(`Changing ${type} ${id} status to: ${newStatus}`);
    
    if (newStatus === 'Close') {
      // Show confirmation dialog for closing/deleting records
      setRecordToDelete({id, type});
      setShowDeleteDialog(true);
      return;
    }
    
    // Update local state based on type for non-close actions
    if (type === 'inquiry') {
      setInquiries(inquiries.map(inquiry => 
        inquiry.id === id ? { ...inquiry, status: newStatus } : inquiry
      ));
    } else {
      setGroupBookings(groupBookings.map(booking => 
        booking.id === id ? { ...booking, status: newStatus } : booking
      ));
    }
    toast.success(`Status updated to ${newStatus}`);
  };
  
  const handleConfirmDelete = async () => {
    if (!recordToDelete) return;
    
    try {
      if (recordToDelete.type === 'inquiry') {
        await deleteInquiry(recordToDelete.id);
        setInquiries(inquiries.filter(inquiry => inquiry.id !== recordToDelete.id));
        if (selectedInquiry?.id === recordToDelete.id) {
          setSelectedInquiry(null);
        }
        toast.success('Inquiry deleted successfully');
      } else {
        await groupBookingService.deleteGroupBooking(recordToDelete.id);
        setGroupBookings(groupBookings.filter(booking => booking.id !== recordToDelete.id));
        if (selectedBooking?.id === recordToDelete.id) {
          setSelectedBooking(null);
        }
        toast.success('Booking deleted successfully');
      }
    } catch (error) {
      console.error(`Error deleting ${recordToDelete.type}:`, error);
      toast.error(`Failed to delete ${recordToDelete.type}`);
    } finally {
      setShowDeleteDialog(false);
      setRecordToDelete(null);
    }
  };

  const fetchInquiries = async () => {
    console.log('Fetching active inquiries');
    setIsLoading(true);
    try {
      const inquiriesData = await getActiveInquiries();
      console.log('Fetched inquiries:', inquiriesData);
      setInquiries(inquiriesData);
    } catch (error) {
      console.error('Error fetching inquiries:', error);
      toast.error('Failed to load inquiries');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchGroupBookings = async () => {
    console.log('Fetching group bookings');
    setIsLoading(true);
    try {
      const bookingsData = await groupBookingService.getGroupBookings();
      console.log('Fetched group bookings:', bookingsData);
      setGroupBookings(bookingsData);
    } catch (error) {
      console.error('Error fetching group bookings:', error);
      toast.error('Failed to load group bookings');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleViewInquiryDetails = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    setSelectedBooking(null);
  };

  const handleViewBookingDetails = (booking: GroupBooking) => {
    setSelectedBooking(booking);
    setSelectedInquiry(null);
  };
  
  const handleCloseInquiry = async (id: string) => {
    try {
      console.log(`Closing inquiry with ID: ${id}`);
      await closeInquiry(id);
      
      // Update local state to reflect the change
      setInquiries(inquiries.filter((inq) => inq.id !== id));
      toast.success('Inquiry marked as closed');
      
      if (selectedInquiry?.id === id) {
        setSelectedInquiry(null);
      }
      
      // Refresh the inquiries list to ensure we have the latest data
      fetchInquiries();
      
    } catch (error) {
      console.error('Error closing inquiry:', error);
      toast.error('Failed to update inquiry status');
    }
  };

  const handleDashboardViewChange = (value: string) => {
    setDashboardView(value as 'inquiries' | 'bookings');
    setSelectedInquiry(null);
    setSelectedBooking(null);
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

  const renderInquiriesTable = () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead className="hidden md:table-cell">Contact</TableHead>
          <TableHead>Destination</TableHead>
          <TableHead className="hidden sm:table-cell">Date</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {inquiries.map((inquiry) => (
          <TableRow key={inquiry.id}>
            <TableCell className="font-medium">{inquiry.name}</TableCell>
            <TableCell className="hidden md:table-cell">
              <div>{inquiry.email}</div>
              <div className="text-sm text-gray-500">{inquiry.phone_number}</div>
            </TableCell>
            <TableCell>{inquiry.interested_package}</TableCell>
            <TableCell className="hidden sm:table-cell">
              {formatDate(inquiry.created_at)}
            </TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="w-24">
                    {inquiry.status || 'Active'}
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white">
                  <DropdownMenuItem onClick={() => handleStatusChange(inquiry.id, 'Active', 'inquiry')}>
                    Active
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleStatusChange(inquiry.id, 'Hold', 'inquiry')}>
                    Hold
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleStatusChange(inquiry.id, 'Close', 'inquiry')}>
                    Close
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
            <TableCell>
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => handleViewInquiryDetails(inquiry)}
                className="text-zonekart-blue hover:text-zonekart-blue hover:bg-zonekart-blue/10"
              >
                View
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  const renderBookingsTable = () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead className="hidden md:table-cell">Contact</TableHead>
          <TableHead>Destination</TableHead>
          <TableHead className="hidden sm:table-cell">Travel Date</TableHead>
          <TableHead className="hidden lg:table-cell">People</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {groupBookings.map((booking) => (
          <TableRow key={booking.id}>
            <TableCell className="font-medium">{booking.full_name}</TableCell>
            <TableCell className="hidden md:table-cell">
              <div>{booking.email}</div>
              <div className="text-sm text-gray-500">{booking.phone || 'N/A'}</div>
            </TableCell>
            <TableCell>{booking.destination}</TableCell>
            <TableCell className="hidden sm:table-cell">
              {booking.travel_date ? new Date(booking.travel_date).toLocaleDateString() : booking.preferred_month || 'TBD'}
            </TableCell>
            <TableCell className="hidden lg:table-cell">
              {booking.num_people || 'N/A'}
            </TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="w-24">
                    {(booking as any).status || 'Active'}
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white">
                  <DropdownMenuItem onClick={() => handleStatusChange(booking.id, 'Active', 'booking')}>
                    Active
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleStatusChange(booking.id, 'Hold', 'booking')}>
                    Hold
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleStatusChange(booking.id, 'Close', 'booking')}>
                    Close
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
            <TableCell>
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => handleViewBookingDetails(booking)}
                className="text-zonekart-blue hover:text-zonekart-blue hover:bg-zonekart-blue/10"
              >
                View
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  const renderInquiryDetails = () => (
    <div className="space-y-4">
      <div>
        <h3 className="font-medium text-sm text-gray-500">Client Name</h3>
        <p>{selectedInquiry!.name}</p>
      </div>
      <div>
        <h3 className="font-medium text-sm text-gray-500">Email</h3>
        <p>{selectedInquiry!.email}</p>
      </div>
      <div>
        <h3 className="font-medium text-sm text-gray-500">Phone</h3>
        <p>{selectedInquiry!.phone_number}</p>
      </div>
      <div>
        <h3 className="font-medium text-sm text-gray-500">Package</h3>
        <p>{selectedInquiry!.interested_package}</p>
      </div>
      <div>
        <h3 className="font-medium text-sm text-gray-500">Date</h3>
        <p>{formatDate(selectedInquiry!.created_at)}</p>
      </div>
      <div>
        <h3 className="font-medium text-sm text-gray-500">Message</h3>
        <p className="whitespace-pre-wrap">{selectedInquiry!.message || 'No message provided'}</p>
      </div>
      
      <AdminComments inquiryId={selectedInquiry!.id} />
    </div>
  );

  const renderBookingDetails = () => (
    <div className="space-y-4">
      <div>
        <h3 className="font-medium text-sm text-gray-500">Client Name</h3>
        <p>{selectedBooking!.full_name}</p>
      </div>
      <div>
        <h3 className="font-medium text-sm text-gray-500">Email</h3>
        <p>{selectedBooking!.email}</p>
      </div>
      <div>
        <h3 className="font-medium text-sm text-gray-500">Phone</h3>
        <p>{selectedBooking!.phone || 'Not provided'}</p>
      </div>
      <div>
        <h3 className="font-medium text-sm text-gray-500">Destination</h3>
        <p>{selectedBooking!.destination}</p>
      </div>
      <div>
        <h3 className="font-medium text-sm text-gray-500">Travel Date</h3>
        <p>{selectedBooking!.travel_date ? new Date(selectedBooking!.travel_date).toLocaleDateString() : selectedBooking!.preferred_month || 'To be determined'}</p>
      </div>
      <div>
        <h3 className="font-medium text-sm text-gray-500">Group Details</h3>
        <p>People: {selectedBooking!.num_people || 'N/A'}</p>
        <p>Adults: {selectedBooking!.num_adults || 'N/A'}</p>
        <p>Children: {selectedBooking!.num_children || 'N/A'}</p>
        <p>Rooms: {selectedBooking!.num_rooms || 'N/A'}</p>
      </div>
      <div>
        <h3 className="font-medium text-sm text-gray-500">Trip Details</h3>
        <p>Duration: {selectedBooking!.travel_duration || 'N/A'}</p>
        <p>Origin: {selectedBooking!.city_of_origin || 'N/A'}</p>
        <p>Group Type: {selectedBooking!.group_type || 'N/A'}</p>
      </div>
      <div>
        <h3 className="font-medium text-sm text-gray-500">Booking Date</h3>
        <p>{formatDate(selectedBooking!.created_at)}</p>
      </div>
      
      <AdminComments bookingId={selectedBooking!.id} />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AdminNavbar />
      
      <div className="flex flex-col md:flex-row p-4 gap-4 flex-grow">
        {/* Main Content */}
        <div className="w-full md:w-2/3 lg:w-3/4">
          <Card className="h-full">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-heading text-zonekart-dark-blue">
                  Dashboard
                </CardTitle>
                <Select value={dashboardView} onValueChange={handleDashboardViewChange}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select view" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="inquiries">Customer Inquiries</SelectItem>
                    <SelectItem value="bookings">Customer Bookings</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-6">Loading...</div>
              ) : dashboardView === 'inquiries' ? (
                inquiries.length > 0 ? (
                  <div className="overflow-x-auto">
                    {renderInquiriesTable()}
                  </div>
                ) : (
                  <div className="text-center py-6 text-gray-500">
                    No active inquiries at the moment.
                  </div>
                )
              ) : (
                groupBookings.length > 0 ? (
                  <div className="overflow-x-auto">
                    {renderBookingsTable()}
                  </div>
                ) : (
                  <div className="text-center py-6 text-gray-500">
                    No group bookings at the moment.
                  </div>
                )
              )}
            </CardContent>
          </Card>
        </div>
        
        {/* Details Panel */}
        <div className="w-full md:w-1/3 lg:w-1/4">
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl font-heading text-zonekart-dark-blue">
                {dashboardView === 'inquiries' ? 'Inquiry Details' : 'Booking Details'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedInquiry ? (
                renderInquiryDetails()
              ) : selectedBooking ? (
                renderBookingDetails()
              ) : (
                <div className="text-center py-10 text-gray-500">
                  Select {dashboardView === 'inquiries' ? 'an inquiry' : 'a booking'} to view details
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Deletion</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to close and delete this {recordToDelete?.type === 'inquiry' ? 'inquiry' : 'booking'}? 
              This action cannot be undone and will permanently remove the record and all associated comments.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleConfirmDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminDashboard;
