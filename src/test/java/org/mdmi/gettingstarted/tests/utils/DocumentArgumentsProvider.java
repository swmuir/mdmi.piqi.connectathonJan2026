package org.mdmi.gettingstarted.tests.utils;

import org.junit.jupiter.api.extension.ExtensionContext;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.ArgumentsProvider;

import java.io.File;
import java.io.IOException;
import java.lang.reflect.AnnotatedElement;
import java.util.stream.Stream;

public class DocumentArgumentsProvider implements ArgumentsProvider {

    private String folder;

    public DocumentArgumentsProvider() {
        // Default constructor, fallback folder or throw error
        this.folder = "src/test/resources/mantis/defaultFolder";
    }

    // Optional: Create a constructor or setter to pass folder dynamically

    @Override
    public Stream<? extends Arguments> provideArguments(ExtensionContext context) throws Exception {
        // Get the test class name dynamically:
        String className = context.getRequiredTestClass().getSimpleName();
        String packageName = context.getRequiredTestClass().getPackageName();
        String lastSegment = packageName.substring(packageName.lastIndexOf('.') + 1);
        System.out.println("Package: " + packageName);
        folder = "src/test/resources/"+ lastSegment + "/" + className.toLowerCase();

        File folderFile = new File(folder);
        if (!folderFile.exists() || !folderFile.isDirectory()) {
        	System.err.println(folderFile.getAbsolutePath());
            throw new IOException("Folder not found: " + folderFile.getAbsolutePath());
        }

        return Stream.of(folderFile.listFiles())
            .filter(File::isFile)
            .map(file -> {
                try {
                    return Arguments.of(file.getCanonicalPath());
                } catch (IOException e) {
                    throw new RuntimeException("Failed to get canonical path for: " + file.getName(), e);
                }
            });
    }
}


//
//public class DocumentArgumentsProvider implements ArgumentsProvider {
//
//    @Override
//    public Stream<? extends Arguments> provideArguments(ExtensionContext context) throws Exception {
//        AnnotatedElement element = context.getTestMethod()
//                .orElseThrow(() -> new IllegalStateException("Test method not found"));
//
//        DocumentFolder folderAnnotation = element.getAnnotation(DocumentFolder.class);
//        if (folderAnnotation == null) {
//            throw new IllegalStateException("@DocumentFolder annotation is missing on the test method");
//        }
//
//        String folderPath = folderAnnotation.value();
//        File folder = new File(folderPath);
//
//        if (!folder.exists() || !folder.isDirectory()) {
//            throw new IOException("Folder not found: " + folder.getAbsolutePath());
//        }
//
//        return Stream.of(folder.listFiles())
//                .filter(File::isFile)
//                .map(file -> {
//                    try {
//                        return file.getCanonicalPath();
//                    } catch (IOException e) {
//                        throw new RuntimeException("Failed to get canonical path for: " + file.getName(), e);
//                    }
//                })
//                .map(Arguments::of);
//    }
//}
