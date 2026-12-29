import React from 'react';
import { Alert, Button, Container } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
    
    // Log error to error reporting service
    console.error('Error caught by boundary:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <>
          <Helmet>
            <title>Error - RealEstatePro</title>
          </Helmet>
          <Container className="py-5">
            <div className="text-center">
              <h1 className="display-1 text-danger">500</h1>
              <h2 className="mb-4">Something went wrong</h2>
              
              <Alert variant="danger" className="mb-4">
                <Alert.Heading>Application Error</Alert.Heading>
                <p>
                  We apologize for the inconvenience. Our team has been notified 
                  and is working to fix the issue.
                </p>
                {process.env.NODE_ENV === 'development' && (
                  <details style={{ whiteSpace: 'pre-wrap' }}>
                    <summary>Error Details</summary>
                    {this.state.error && this.state.error.toString()}
                    <br />
                    {this.state.errorInfo?.componentStack}
                  </details>
                )}
              </Alert>

              <div className="d-flex justify-content-center gap-3">
                <Button variant="primary" onClick={this.handleReload}>
                  Reload Page
                </Button>
                <Button variant="outline-primary" onClick={this.handleGoHome}>
                  Go to Home
                </Button>
              </div>
            </div>
          </Container>
        </>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;