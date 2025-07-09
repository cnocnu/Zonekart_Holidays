
import React from 'react';
import { Card } from '@/components/ui/card';
import ContactForm from './ContactForm';

const InquiryForm = () => {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Interested in our travel packages? Fill out the form below and our travel experts will get back to you shortly.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-background to-muted/50 p-8 rounded-2xl border shadow-lg">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-12 w-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Visit Our Office</h3>
            </div>
            
            <div className="grid gap-6">
              <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-muted/50 transition-all duration-300">
                <div className="bg-gradient-to-br from-primary to-primary/80 p-3 rounded-full group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-lg mb-1">Phone</h4>
                  <p className="text-muted-foreground font-medium text-lg">+91 9966865599</p>
                </div>
              </div>
              
              <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-muted/50 transition-all duration-300">
                <div className="bg-gradient-to-br from-secondary to-secondary/80 p-3 rounded-full group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-lg mb-1">Email</h4>
                  <p className="text-muted-foreground font-medium">info@zonekartholidays.com</p>
                  <p className="text-muted-foreground font-medium">support@zonekartholidays.com</p>
                </div>
              </div>
              
              <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-muted/50 transition-all duration-300">
                <div className="bg-gradient-to-br from-accent to-accent/80 p-3 rounded-full group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-lg mb-1">Address</h4>
                  <p className="text-muted-foreground font-medium leading-relaxed">1ST FLOOR, NCS MULTIPLEX, RTC Complex Area, Balaji Nagar,<br />Vizianagaram, Andhra Pradesh 535003</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10 p-6 bg-gradient-to-r from-muted/30 to-muted/50 rounded-xl border border-border/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-foreground">Business Hours</h3>
              </div>
              <div className="grid gap-3">
                <div className="flex justify-between items-center p-3 bg-background/80 rounded-lg border border-border/30">
                  <span className="text-muted-foreground font-medium">Monday - Friday:</span>
                  <span className="font-bold text-foreground">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-background/80 rounded-lg border border-border/30">
                  <span className="text-muted-foreground font-medium">Saturday:</span>
                  <span className="font-bold text-foreground">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-background/80 rounded-lg border border-border/30">
                  <span className="text-muted-foreground font-medium">Sunday:</span>
                  <span className="font-bold text-destructive">Closed</span>
                </div>
              </div>
            </div>
            
            <div className="mt-10 text-center">
              <button className="group relative overflow-hidden bg-gradient-to-r from-primary via-secondary to-accent hover:from-accent hover:via-primary hover:to-secondary text-white font-bold py-4 px-8 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                <span className="relative z-10 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Now: +91 9966865599
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
          
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default InquiryForm;
