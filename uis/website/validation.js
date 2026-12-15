document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('application-form');
  const successMessage = document.getElementById('success-message');
  const lowVolumeWarning = document.getElementById('low-volume-warning');

  // Field configurations for real-time validation
  const fieldsConfig = {
    companyName: { event: 'blur', validator: validateCompanyName },
    contactPerson: { event: 'blur', validator: validateContactPerson },
    email: { event: 'blur', validator: validateEmail },
    phone: { event: 'blur', validator: validatePhone },
    website: { event: 'blur', validator: validateWebsite },
    country: { event: 'change', validator: validateCountry },
    productType: { event: 'change', validator: validateProductType },
    monthlyVolume: { event: 'change', validator: validateMonthlyVolume },
    services: { event: 'change', validator: validateServices },
    current3PL: { event: 'change', validator: validateCurrent3PL },
    comments: { event: 'input', validator: validateComments },
    privacyPolicy: { event: 'change', validator: validatePrivacyPolicy }
  };

  // Attach real-time validators
  Object.entries(fieldsConfig).forEach(([fieldName, config]) => {
    const fields = document.getElementsByName(fieldName);
    fields.forEach(field => {
      field.addEventListener(config.event, () => {
        config.validator(fieldName);
      });
    });
  });

  // Handle form submission
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Clear all previous error messages
    clearAllErrors();

    // Validate all fields
    const errors = {};
    Object.keys(fieldsConfig).forEach(fieldName => {
      const result = fieldsConfig[fieldName].validator(fieldName);
      if (!result.isValid) {
        errors[fieldName] = result.message;
      }
    });

    // If there are errors, display them and focus first error
    if (Object.keys(errors).length > 0) {
      displayErrors(errors);
      focusFirstError(errors);
      return;
    }

    // Check low volume restriction
    const volumeSelect = document.getElementById('monthly-volume');
    const productTypeSelect = document.getElementById('product-type');
    
    if (volumeSelect.value === '0-100' && productTypeSelect.value !== '') {
      const lowVolumeMsg = 'Para volúmenes menores a 100 envíos mensuales, nuestros servicios podrían no ser la solución más eficiente. ¿Seguro que quieres continuar?';
      if (!confirm(lowVolumeMsg)) {
        return;
      }
    }

    // If all validations pass, show success message
    submitForm();
  });

  // Handle reset button
  form.addEventListener('reset', function() {
    setTimeout(() => {
      clearAllErrors();
      document.getElementById('comments-count').textContent = '0';
      lowVolumeWarning.classList.add('hidden');
    }, 0);
  });

  // ========== VALIDATORS ==========

  function validateCompanyName(fieldName) {
    const field = document.getElementById('company-name');
    const value = field.value.trim();

    if (value.length < 2) {
      return {
        isValid: false,
        message: 'El nombre de la empresa debe tener al menos 2 caracteres'
      };
    }

    clearFieldError(fieldName);
    return { isValid: true, message: '' };
  }

  function validateContactPerson(fieldName) {
    const field = document.getElementById('contact-person');
    const value = field.value.trim();
    const words = value.split(/\s+/).filter(word => word.length > 0);

    if (words.length < 2) {
      return {
        isValid: false,
        message: 'Ingresa nombre y apellido del contacto'
      };
    }

    clearFieldError(fieldName);
    return { isValid: true, message: '' };
  }

  function validateEmail(fieldName) {
    const field = document.getElementById('email');
    const value = field.value.trim();

    // Simple but effective email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value || !emailRegex.test(value)) {
      return {
        isValid: false,
        message: 'Ingresa un email corporativo válido (ejemplo: nombre@empresa.com)'
      };
    }

    clearFieldError(fieldName);
    return { isValid: true, message: '' };
  }

  function validatePhone(fieldName) {
    const field = document.getElementById('phone');
    const value = field.value.trim();

    // Must start with + followed by numbers/spaces
    const phoneRegex = /^\+[\d\s]+$/;

    if (!value || !phoneRegex.test(value)) {
      return {
        isValid: false,
        message: 'El teléfono debe incluir código de país (ejemplo: +1 213 555 0147)'
      };
    }

    clearFieldError(fieldName);
    return { isValid: true, message: '' };
  }

  function validateWebsite(fieldName) {
    const field = document.getElementById('website');
    const value = field.value.trim();

    // If empty, it's optional (valid)
    if (!value) {
      clearFieldError(fieldName);
      return { isValid: true, message: '' };
    }

    // If provided, must start with http:// or https://
    if (!value.startsWith('http://') && !value.startsWith('https://')) {
      return {
        isValid: false,
        message: 'Si incluyes sitio web, debe ser una URL válida'
      };
    }

    clearFieldError(fieldName);
    return { isValid: true, message: '' };
  }

  function validateCountry(fieldName) {
    const field = document.getElementById('country');
    const value = field.value.trim();

    if (!value) {
      return {
        isValid: false,
        message: 'Selecciona el país de operación principal'
      };
    }

    clearFieldError(fieldName);
    return { isValid: true, message: '' };
  }

  function validateProductType(fieldName) {
    const field = document.getElementById('product-type');
    const value = field.value.trim();

    if (!value) {
      return {
        isValid: false,
        message: 'Selecciona el tipo de producto que manejas'
      };
    }

    clearFieldError(fieldName);
    return { isValid: true, message: '' };
  }

  function validateMonthlyVolume(fieldName) {
    const field = document.getElementById('monthly-volume');
    const value = field.value.trim();

    if (!value) {
      return {
        isValid: false,
        message: 'Selecciona el volumen mensual estimado'
      };
    }

    clearFieldError(fieldName);
    return { isValid: true, message: '' };
  }

  function validateServices(fieldName) {
    const checkboxes = document.querySelectorAll('input[name="services"]:checked');

    if (checkboxes.length === 0) {
      return {
        isValid: false,
        message: 'Selecciona al menos un servicio de interés'
      };
    }

    clearFieldError(fieldName);
    return { isValid: true, message: '' };
  }

  function validateCurrent3PL(fieldName) {
    const radios = document.querySelectorAll('input[name="current3PL"]:checked');

    if (radios.length === 0) {
      return {
        isValid: false,
        message: 'Indica si actualmente trabajas con otro proveedor logístico'
      };
    }

    clearFieldError(fieldName);
    return { isValid: true, message: '' };
  }

  function validateComments(fieldName) {
    const field = document.getElementById('comments');
    const value = field.value;
    const counter = document.getElementById('comments-count');

    counter.textContent = value.length;

    if (value.length > 500) {
      return {
        isValid: false,
        message: `Los comentarios no pueden exceder 500 caracteres (quedan ${500 - value.length})`
      };
    }

    clearFieldError(fieldName);
    return { isValid: true, message: '' };
  }

  function validatePrivacyPolicy(fieldName) {
    const field = document.getElementById('privacy-policy');

    if (!field.checked) {
      return {
        isValid: false,
        message: 'Debes aceptar la política de privacidad para continuar'
      };
    }

    clearFieldError(fieldName);
    return { isValid: true, message: '' };
  }

  // ========== ERROR HANDLING ==========

  function displayErrors(errors) {
    Object.entries(errors).forEach(([fieldName, message]) => {
      const errorDiv = document.getElementById(`error-${fieldName}`);
      if (errorDiv) {
        errorDiv.textContent = message;

        // Add visual error state
        if (fieldName === 'services') {
          const checkboxes = document.querySelectorAll('input[name="services"]');
          checkboxes.forEach(cb => {
            cb.setAttribute('aria-invalid', 'true');
          });
        } else if (fieldName === 'current3PL') {
          const radios = document.querySelectorAll('input[name="current3PL"]');
          radios.forEach(r => {
            r.setAttribute('aria-invalid', 'true');
          });
        } else if (fieldName === 'privacyPolicy') {
          const field = document.getElementById('privacy-policy');
          field.setAttribute('aria-invalid', 'true');
          field.classList.add('border-red-600');
        } else {
          const field = document.getElementById(getFieldId(fieldName));
          if (field) {
            field.setAttribute('aria-invalid', 'true');
            field.classList.add('border-red-600');
          }
        }
      }
    });
  }

  function clearFieldError(fieldName) {
    const errorDiv = document.getElementById(`error-${fieldName}`);
    if (errorDiv) {
      errorDiv.textContent = '';

      if (fieldName === 'services') {
        const checkboxes = document.querySelectorAll('input[name="services"]');
        checkboxes.forEach(cb => {
          cb.setAttribute('aria-invalid', 'false');
        });
      } else if (fieldName === 'current3PL') {
        const radios = document.querySelectorAll('input[name="current3PL"]');
        radios.forEach(r => {
          r.setAttribute('aria-invalid', 'false');
        });
      } else if (fieldName === 'privacyPolicy') {
        const field = document.getElementById('privacy-policy');
        field.setAttribute('aria-invalid', 'false');
        field.classList.remove('border-red-600');
      } else {
        const field = document.getElementById(getFieldId(fieldName));
        if (field) {
          field.setAttribute('aria-invalid', 'false');
          field.classList.remove('border-red-600');
        }
      }
    }
  }

  function clearAllErrors() {
    Object.keys(fieldsConfig).forEach(fieldName => {
      clearFieldError(fieldName);
    });
  }

  function getFieldId(fieldName) {
    const mapping = {
      companyName: 'company-name',
      contactPerson: 'contact-person',
      email: 'email',
      phone: 'phone',
      website: 'website',
      country: 'country',
      productType: 'product-type',
      monthlyVolume: 'monthly-volume',
      comments: 'comments',
      privacyPolicy: 'privacy-policy'
    };
    return mapping[fieldName] || fieldName;
  }

  function focusFirstError(errors) {
    const errorOrder = [
      'companyName',
      'contactPerson',
      'email',
      'phone',
      'website',
      'country',
      'productType',
      'monthlyVolume',
      'services',
      'current3PL',
      'comments',
      'privacyPolicy'
    ];

    for (const fieldName of errorOrder) {
      if (errors[fieldName]) {
        if (fieldName === 'services') {
          document.getElementById('service-storage').focus();
        } else if (fieldName === 'current3PL') {
          document.getElementById('3pl-yes').focus();
        } else {
          const fieldId = getFieldId(fieldName);
          const field = document.getElementById(fieldId);
          if (field) {
            field.focus();
            field.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
        break;
      }
    }
  }

  function submitForm() {
    // Hide form
    form.classList.add('hidden');

    // Show success message
    successMessage.classList.remove('hidden');
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});
