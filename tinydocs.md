Tiny logo
Home
Pricing
Language Packs
Log In
Get Free API Key
Get TinyMCE
TinyMCE Documentation
Getting started
Introduction to TinyMCE
Installation
Cloud
Quick start guide
Supported Integrations
Backend Integrations
Other Integrations
Self-hosted
ZIP
Upgrading TinyMCE
How-to guides
Examples
Initial configuration
Interface
Content
Plugins
Accessibility
Security
Release information
Invalid API key
License key
Support
Usage-Based Billing
API Reference
Banner offering a free 14-day trial for the Professional Plan, encouraging users to sign up and experience enhanced capabilities with no initial commitment. A 'Start trial' button is displayed at the bottom
TinyMCE Documentation
Getting started
Installation
Cloud
Quick start guide
TinyMCE Documentation v8
Contents
Install TinyMCE using the Tiny Cloud
Include the TinyMCE script
Initialize TinyMCE as part of a web form
Update the "no-api-key" placeholder with your API key
Save the content from the editor
Next Steps
See what's coming, vote on features, and submit your ideas
Quick start: TinyMCE with Tiny Cloud
Install TinyMCE using the Tiny Cloud
TinyMCE 8 is a powerful and flexible rich text editor that can be embedded in web applications. This quick start covers how to add a TinyMCE editor to a web page using the Tiny Cloud.

It only takes 2 minutes to create your free Tiny account and get the API key:

Sign up
 with email
GoogleGitHub->
Include the TinyMCE script
Include the following line of code in the <head> of a HTML page:

<script src="https://cdn.tiny.cloud/1/no-api-key/tinymce/8/tinymce.min.js" referrerpolicy="origin" crossorigin="anonymous"></script>
Initialize TinyMCE as part of a web form
Initialize TinyMCE 8 on any element (or elements) on the web page by passing an object containing a selector value to tinymce.init(). The selector value can be any valid CSS selector.

For example, to replace <textarea id="mytextarea"> with a TinyMCE 8 editor instance, pass the selector '#mytextarea' to tinymce.init():

<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <script src="https://cdn.tiny.cloud/1/no-api-key/tinymce/8/tinymce.min.js" referrerpolicy="origin" crossorigin="anonymous"></script>
    <script>
      tinymce.init({
        selector: '#mytextarea'
      });
    </script>
  </head>

  <body>
    <h1>TinyMCE Quick Start Guide</h1>
    <form method="post">
      <textarea id="mytextarea">Hello, World!</textarea>
    </form>
  </body>
</html>
Adding this content to an HTML file and opening it in a web browser will load a TinyMCE editor, such as:

TinyMCE

HTML

JS

Edit on CodePen











p
Build with
Update the "no-api-key" placeholder with your API key
To remove the notice:

This domain is not registered with Tiny Cloud. Please see the quick start guide or create an account.

Update the no-api-key placeholder in the source script (<script src=...) with your Tiny Cloud API key, which is created when signing up to the Tiny Cloud.

Signing up for a Tiny Cloud API key will also provide a trial of the Premium Plugins.

Save the content from the editor
To retrieve content from the editor, either process the content with a form handler or use the getContent API.

If you use a form handler, once the <form> is submitted, TinyMCE 8 will POST the content in the same way as a normal HTML <textarea>, including the HTML elements and inline CSS of the editor content. The host’s form handler can process the submitted content in the same way as content from a regular <textarea>.

Next Steps
For information on:

Customizing TinyMCE, see: Basic Setup.

The three editor modes, see:

TinyMCE classic editing mode.

TinyMCE inline editing mode.

TinyMCE distraction-free editing mode.

Adding TinyMCE plugins, see: Work with plugins to extend TinyMCE.

Localizing the TinyMCE editor, see: Localize TinyMCE.

For information on the CSS required to render some TinyMCE elements outside of the editor, see: CSS for rendering TinyMCE content outside the editor.


Stay Connected

SOC2 compliance badge
Products

TinyMCE
Drive
MoxieManager
Pricing

TinyMCE
Drive
MoxieManager
Developers

Documentation
Get Started
Integrations
API Reference
Roadmap
Support
Blog
Editor Comparisons
Get TinyMCE Free
Company

About
Who is Tiny?
Careers
Partners
Contact Us
Legal
Security
© Copyright 2025 Tiny Technologies Inc.
TinyMCE® and Tiny® are registered trademarks of Tiny Technologies, Inc.

Cookie settings

