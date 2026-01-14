package org.mdmi.gettingstarted.tests.utils;

import java.lang.annotation.*;

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
@Documented
public @interface DocumentFolder {
    String value(); // folder path
}

