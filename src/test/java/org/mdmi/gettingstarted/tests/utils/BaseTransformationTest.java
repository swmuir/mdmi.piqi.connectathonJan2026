package org.mdmi.gettingstarted.tests.utils;
/*******************************************************************************
 * Copyright (c) 2023 seanmuir.
 * All rights reserved. This program and the accompanying materials
 * are made available under the terms of the Eclipse Public License v1.0
 * which accompanies this distribution, and is available at
 * http://www.eclipse.org/legal/epl-v10.html
 *
 * Contributors:
 *     seanmuir - initial API and implementation
 *
 *******************************************************************************/

import java.io.BufferedWriter;
import java.io.IOException;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import org.apache.commons.io.FilenameUtils;
import org.hl7.fhir.r4.model.Resource;
import org.mdmi.rt.service.web.Application;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.TestPropertySource;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;

import ca.uhn.fhir.context.FhirContext;
import ca.uhn.fhir.parser.DataFormatException;
import ca.uhn.fhir.validation.FhirValidator;
import ca.uhn.fhir.validation.SingleValidationMessage;
import ca.uhn.fhir.validation.ValidationResult;
/**
 * @author seanmuir
 *
 */


@SpringBootTest(classes = Application.class, webEnvironment = WebEnvironment.RANDOM_PORT)
@TestPropertySource(properties = {
	    "mdmi.maps=src/main/resources/maps"
	})
public class BaseTransformationTest {


	 static {

		   // Helper to get environment variable or fallback to default
		    String maps = System.getenv().getOrDefault("MDMI_MAPS", "src/main/resources/maps");
		    String loggingLevel = System.getenv().getOrDefault("LOGGING_LEVEL_MDMI", "TRACE");
		    String fhirUrl = System.getenv().getOrDefault("FHIR_TERMINOLOGY_URL", "http://localhost:8080/fhir");

		    System.setProperty("mdmi.maps", maps);
		    System.setProperty("LOGGING_LEVEL_MDMI", loggingLevel);
		    System.setProperty("FHIR_TERMINOLOGY_URL", fhirUrl);

		    // XML related properties (usually don’t need env override)
		    System.setProperty("javax.xml.stream.XMLInputFactory",
		                       "com.sun.xml.internal.stream.XMLInputFactoryImpl");
		    System.setProperty("javax.xml.validation.SchemaFactory:http://www.w3.org/2001/XMLSchema",
		                       "com.sun.org.apache.xerces.internal.jaxp.validation.XMLSchemaFactory");

	    }



	@Autowired
	private TestRestTemplate template;




	protected boolean runTransformation(String source, String target, String message, String extension) throws Exception {
	    // Prepare multipart request body
	    MultiValueMap<String, Object> requestBody = new LinkedMultiValueMap<>();
	    requestBody.add("source", source);
	    requestBody.add("target", target);
	    requestBody.add("message", new FileSystemResource(Paths.get(message)));

	    // Send request
	    ResponseEntity<String> response = template.postForEntity("/mdmi/transformation", requestBody, String.class);

	    // Build test output directory
	    Path messagePath = Paths.get(message);
	    String suiteName = messagePath.getParent().getFileName().toString();
	    String testName = FilenameUtils.removeExtension(messagePath.getFileName().toString());
	    Path testDir = Paths.get("target", "test-output",suiteName, testName);
	    Files.createDirectories(testDir);

	    // Write response to file
	    Path outputFile = testDir.resolve(testName + "." + extension);
	    Path outputLogFile = testDir.resolve(testName + ".log" );
	    Files.write(outputFile, response.getBody().getBytes());


	    if  (target.startsWith("FHIR")) {
	    	 return validateFHIR(response.getBody(),outputLogFile);
	    } else {
	    	return true;
	    }

	}



	 public static boolean validateFHIR(String fhirJson, Path outputLogFile) {
	        FhirContext ctx = FhirContext.forR4();
	        FhirValidator validator = ctx.newValidator();
	        Charset charset = StandardCharsets.UTF_8;
	        try (BufferedWriter writer =   Files.newBufferedWriter(outputLogFile,charset)) {

	            Resource resource = (Resource) ctx.newJsonParser().parseResource(fhirJson);

	            ValidationResult result = validator.validateWithResult(resource);

	            if (result.isSuccessful()) {
	                writer.write("✅ Fully valid FHIR resource\n");
	                return true;
	            } else {
	                writer.write("❌ Validation errors:\n");
	                for (SingleValidationMessage next : result.getMessages()) {
	                    writer.write("- " + next.getSeverity() + ": " + next.getMessage() + "\n");
	                }
	                return false;  // typically false if validation fails
	            }
	        } catch (DataFormatException e) {
	        	 try (BufferedWriter writer =   Files.newBufferedWriter(outputLogFile,charset)) {
	                writer.write("❌ Not valid FHIR JSON/XML: " + e.getMessage() + "\n");
	            } catch (IOException ioEx) {
	                ioEx.printStackTrace();
	            }
	            return false;
	        } catch (IOException ioException) {
	            ioException.printStackTrace();
	            return false;
	        }
	    }

}
