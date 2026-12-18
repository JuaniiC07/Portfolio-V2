import React, { useState } from 'react';
import { contact } from '@/config';
import { Mail, Github, Linkedin, Copy, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  const socialLinks = [
    { icon: Mail, label: 'Email', href: `mailto:${contact.email}` },
    { icon: Github, label: 'GitHub', href: contact.github },
    { icon: Linkedin, label: 'LinkedIn', href: contact.linkedin },
  ];

  return (
    <div className="container mx-auto px-4 md:px-8 max-w-2xl py-16 md:py-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold text-text-strong mb-4">
          Hablemos
        </h2>
        <p className="text-lg text-text-muted max-w-2xl mx-auto">
          {contact.invitation}
        </p>
      </motion.div>

      {/* Social Links */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12"
      >
        {socialLinks.map((link, index) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
            className="flex items-center gap-3 px-6 py-3 bg-surface border border-border rounded-full hover:border-accent/50 transition-all group"
          >
            <link.icon className="w-5 h-5 text-text-muted group-hover:text-accent transition-colors" />
            <span className="font-medium text-text group-hover:text-accent transition-colors">
              {link.label}
            </span>
          </motion.a>
        ))}
      </motion.div>

      {/* Email Copy Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="text-center"
      >
        <button
          onClick={copyEmail}
          className="inline-flex items-center gap-2 px-6 py-3 border border-accent text-accent rounded-full hover:bg-accent/10 transition-colors"
        >
          {copied ? (
            <Check size={18} className="text-accent" />
          ) : (
            <Copy size={18} />
          )}
          <span>{copied ? '¡Copiado!' : 'Copiar email'}</span>
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="mt-12 pt-8 border-t border-border text-center text-sm text-text-muted"
      >
        <p>
          Estoy abierto a colaboraciones, oportunidades laborales y conversaciones técnicas.
        </p>
      </motion.div>
    </div>
  );
};

export default ContactSection;